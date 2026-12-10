import os,secrets,sys,tempfile
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","backend")
tmp=tempfile.mkdtemp()
os.environ["LUMIO_DB"]=os.path.join(tmp,"prueba_roles.db")
os.environ["LUMIO_SECRET"]="clave-de-prueba"
CLAVE_ADMIN=secrets.token_urlsafe(12)
os.environ["LUMIO_ADMIN_CLAVE"]=CLAVE_ADMIN
os.environ.setdefault("AWS_DEFAULT_REGION","us-east-1")
sys.path.insert(0,base)
os.chdir(tmp)
from fastapi.testclient import TestClient
import main

resultados=[]
def comprobar(nombre,condicion,detalle=""):
    resultados.append(bool(condicion))
    print(("OK   " if condicion else "FALLA")+" | "+nombre+(" | "+detalle if detalle else ""))

with TestClient(main.app) as cliente:
    def iniciar_sesion(correo,contrasena):
        return cliente.post("/api/usuarios/login",json={"correo":correo,"contrasena":contrasena})
    def cabecera(correo,contrasena):
        return {"Authorization":"Bearer "+iniciar_sesion(correo,contrasena).json()["token"]}

    administrador=cabecera("admin@lumio.app",CLAVE_ADMIN)
    for nombre,correo,rol in [("Editor Prueba","editor@lumio.app","Editor"),("Auditor Prueba","auditor@lumio.app","Auditor")]:
        respuesta=cliente.post("/api/usuarios/",json={"nombre":nombre,"correo":correo,"contrasena":"claveSegura1","rol":rol},headers=administrador)
        comprobar("R1 administrador crea usuario con rol "+rol+" -> 201",respuesta.status_code==201 and respuesta.json()["rol"]==rol,str(respuesta.status_code))
    respuesta=cliente.post("/api/usuarios/",json={"nombre":"Raro","correo":"raro@lumio.app","contrasena":"claveSegura1","rol":"Superusuario"},headers=administrador)
    comprobar("R1b rol inexistente -> 400",respuesta.status_code==400,respuesta.json().get("detail",""))

    respuesta=cliente.post("/api/usuarios/registro",json={"nombre":"Cliente Nuevo","correo":"cliente@lumio.app","contrasena":"claveSegura1","rol":"Administrador"})
    comprobar("R2 el registro publico siempre crea rol Usuario aunque se envie otro rol",respuesta.status_code==201 and respuesta.json()["rol"]=="Usuario",respuesta.json().get("rol",""))

    cliente_sesion=cabecera("cliente@lumio.app","claveSegura1")
    editor=cabecera("editor@lumio.app","claveSegura1")
    auditor=cabecera("auditor@lumio.app","claveSegura1")

    comprobar("R3 editor crea categoria -> 201",cliente.post("/api/categorias/",json={"nombre":"Moda","descripcion":"x"},headers=editor).status_code==201)
    comprobar("R3b auditor crea categoria -> 403",cliente.post("/api/categorias/",json={"nombre":"Otra","descripcion":"x"},headers=auditor).status_code==403)
    comprobar("R3c cliente crea categoria -> 403",cliente.post("/api/categorias/",json={"nombre":"Otra","descripcion":"x"},headers=cliente_sesion).status_code==403)

    comprobar("R4 auditor consulta auditoria -> 200",cliente.get("/api/auditoria/",headers=auditor).status_code==200)
    comprobar("R4b editor consulta auditoria -> 403",cliente.get("/api/auditoria/",headers=editor).status_code==403)
    comprobar("R4c cliente consulta auditoria -> 403",cliente.get("/api/auditoria/",headers=cliente_sesion).status_code==403)

    comprobar("R5 editor lista usuarios -> 403",cliente.get("/api/usuarios/",headers=editor).status_code==403)
    comprobar("R5b auditor lista usuarios -> 403",cliente.get("/api/usuarios/",headers=auditor).status_code==403)

    datos={"titulo":"x","descripcion":"","categoria_id":"1"}
    respuesta=cliente.post("/api/imagenes/",files={"archivo":("a.png",b"x","image/png")},data=datos,headers=auditor)
    comprobar("R6 auditor sube imagen -> 403 (solo lectura)",respuesta.status_code==403,str(respuesta.status_code))
    comprobar("R6b auditor lista imagenes -> 200",cliente.get("/api/imagenes/",headers=auditor).status_code==200)

    respuesta=cliente.patch("/api/usuarios/"+str(cliente.get("/api/usuarios/",headers=administrador).json()[-1]["id"]),json={"rol":"Auditor"},headers=editor)
    comprobar("R7 editor cambia el rol de un usuario -> 403",respuesta.status_code==403,str(respuesta.status_code))

    from sqlmodel import Session
    import db
    from models import Imagen
    with Session(db.engine) as sesion:
        sesion.add(Imagen(titulo="Prueba guardados",nombre_archivo="arte/guardados.png",url="https://x/g.png",descripcion="",categoria_id=1,usuario_id=1))
        sesion.commit()
    imagen_id=cliente.get("/api/imagenes/",headers=cliente_sesion).json()[0]["id"]

    respuesta=cliente.post("/api/guardados/"+str(imagen_id),headers=cliente_sesion)
    comprobar("R8 usuario guarda una imagen -> 204",respuesta.status_code==204,str(respuesta.status_code))
    cliente.post("/api/guardados/"+str(imagen_id),headers=cliente_sesion)
    guardadas=cliente.get("/api/guardados/",headers=cliente_sesion).json()
    comprobar("R8b la imagen aparece en sus guardados",[g["id"] for g in guardadas]==[imagen_id],str(len(guardadas)))
    comprobar("R8c guardar dos veces no duplica",len(guardadas)==1,str(len(guardadas)))
    comprobar("R8d otro usuario no ve los guardados del cliente",cliente.get("/api/guardados/",headers=editor).json()==[])

    comprobar("R9 auditor guarda una imagen -> 403 (solo lectura)",cliente.post("/api/guardados/"+str(imagen_id),headers=auditor).status_code==403)
    comprobar("R9b auditor lista sus guardados -> 200 y vacio",cliente.get("/api/guardados/",headers=auditor).json()==[])
    comprobar("R10 guardar una imagen que no existe -> 404",cliente.post("/api/guardados/9999",headers=cliente_sesion).status_code==404)
    comprobar("R10b guardados sin sesion -> 401",cliente.get("/api/guardados/").status_code==401)

    respuesta=cliente.delete("/api/guardados/"+str(imagen_id),headers=cliente_sesion)
    comprobar("R11 usuario quita la imagen guardada -> 204 y la lista queda vacia",respuesta.status_code==204 and cliente.get("/api/guardados/",headers=cliente_sesion).json()==[])

    cliente.post("/api/guardados/"+str(imagen_id),headers=cliente_sesion)
    cliente.delete("/api/imagenes/"+str(imagen_id),headers=editor)
    comprobar("R12 al eliminar la imagen desaparece de los guardados",cliente.get("/api/guardados/",headers=cliente_sesion).json()==[])

print("\nRESULTADO: %d/%d comprobaciones correctas"%(sum(resultados),len(resultados)))
sys.exit(0 if all(resultados) else 1)
