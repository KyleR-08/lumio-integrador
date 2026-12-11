# Pruebas de los controles de la Fase 4 de Seguridad. Usan una base temporal y no llaman a AWS.
# Uso (desde la carpeta backend): python ../pruebas/prueba_fase4.py
import os,secrets,sqlite3,sys,tempfile
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","backend")
tmp=tempfile.mkdtemp()
RUTA=os.path.join(tmp,"fase4.db")
os.environ["LUMIO_DB"]=RUTA
os.environ["LUMIO_SECRET"]=secrets.token_hex(16)
CLAVE_ADMIN=secrets.token_urlsafe(12)
os.environ["LUMIO_ADMIN_CLAVE"]=CLAVE_ADMIN
os.environ["AWS_ACCESS_KEY_ID"]="prueba"
os.environ["AWS_SECRET_ACCESS_KEY"]="prueba"
os.environ.setdefault("AWS_DEFAULT_REGION","us-east-1")
sys.path.insert(0,base)
os.chdir(tmp)
from fastapi.testclient import TestClient
from sqlmodel import Session
import main
from db import engine
from models import Imagen

res=[]
def t(nombre,ok,detalle=""):
    res.append(bool(ok))
    print(("OK   " if ok else "FALLA")+" | "+nombre+(" | "+detalle if detalle else ""))

with TestClient(main.app) as c:
    def login(correo,clave): return c.post("/api/usuarios/login",json={"correo":correo,"contrasena":clave})
    def cab(correo,clave): return {"Authorization":"Bearer "+login(correo,clave).json()["token"]}
    adm=cab("admin@lumio.app",CLAVE_ADMIN)
    ids={}
    for correo,rol in [("a@prueba.test","Usuario"),("b@prueba.test","Usuario"),("d@prueba.test","Usuario")]:
        ids[correo[0]]=c.post("/api/usuarios/",json={"nombre":correo,"correo":correo,"contrasena":"claveSegura1","rol":rol},headers=adm).json()["id"]
    a=cab("a@prueba.test","claveSegura1")
    with Session(engine) as s:
        imagen=Imagen(titulo="x",nombre_archivo="arte/x.png",url="https://x/y.png",descripcion="",categoria_id=1,usuario_id=ids["d"]); s.add(imagen); s.commit(); s.refresh(imagen); iid=imagen.id

    url=c.get("/api/imagenes/",headers=a).json()[0]["url"]
    t("F1 la API entrega enlaces temporales de 15 minutos","X-Amz-Signature" in url and "X-Amz-Expires=900" in url)

    r=c.patch("/api/usuarios/"+str(ids["a"]),json={"correo":"b@prueba.test"},headers=a)
    t("F2 no se puede tomar el correo de otra cuenta -> 400",r.status_code==400 and login("b@prueba.test","claveSegura1").status_code==200,str(r.status_code))

    c.patch("/api/usuarios/"+str(ids["d"]),json={"rol":"Auditor"},headers=adm)
    d=cab("d@prueba.test","claveSegura1")
    r1=c.patch("/api/imagenes/"+str(iid),json={"titulo":"y"},headers=d); r2=c.delete("/api/imagenes/"+str(iid),headers=d)
    t("F3 Auditor no modifica ni elimina sus imagenes anteriores -> 403",r1.status_code==403 and r2.status_code==403,str(r1.status_code)+" "+str(r2.status_code))

    c.patch("/api/usuarios/"+str(ids["a"]),json={"contrasena":"otraClave123"},headers=adm)
    r=c.get("/api/categorias/",headers=a)
    t("F4 al cambiar la clave la sesion anterior deja de valer -> 401",r.status_code==401,str(r.status_code))

    antes=c.get("/api/auditoria/integridad",headers=adm).json()
    t("F5 registro integro con sus sellos",antes["integra"] and antes["sellados"]>0,str(antes))

    base_datos=sqlite3.connect(RUTA)
    def bloqueado(consulta):
        try:
            base_datos.execute(consulta); base_datos.commit(); return False
        except sqlite3.DatabaseError:
            base_datos.rollback(); return True
    t("F6 la base rechaza UPDATE sobre el registro",bloqueado("update eventoauditoria set resultado='EXITO' where id=1"))
    t("F7 la base rechaza DELETE sobre el registro",bloqueado("delete from eventoauditoria where id=1"))
    base_datos.execute("drop trigger eventoauditoria_sin_update"); base_datos.execute("update eventoauditoria set detalle='manipulado' where id=2"); base_datos.commit()
    despues=c.get("/api/auditoria/integridad",headers=adm).json()
    t("F8 una alteracion hecha quitando la proteccion queda detectada",not despues["integra"] and despues["alterados"],str(despues["alterados"]))
    r=c.get("/api/auditoria/integridad",headers=d); t("F9 el Auditor puede verificar la integridad -> 200",r.status_code==200,str(r.status_code))

    for i in range(6): login("b@prueba.test","mala"+str(i))
    alertas=c.get("/api/auditoria/?accion=ALERTA_SEGURIDAD",headers=adm).json()
    t("F10 el bloqueo de una cuenta genera una alerta",len(alertas)>0,alertas[0]["detalle"] if alertas else "")
    e=cab("a@prueba.test","otraClave123")
    for i in range(6): c.get("/api/usuarios/",headers=e)
    alertas2=c.get("/api/auditoria/?accion=ALERTA_SEGURIDAD",headers=adm).json()
    t("F11 accesos denegados repetidos generan una alerta",len(alertas2)>len(alertas),str(len(alertas2)))
print("\nRESULTADO: %d/%d comprobaciones correctas"%(sum(res),len(res)))
