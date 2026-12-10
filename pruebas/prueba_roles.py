import os,sys,tempfile
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","backend")
tmp=tempfile.mkdtemp()
os.environ["LUMIO_DB"]=os.path.join(tmp,"prueba_roles.db")
os.environ["LUMIO_SECRET"]="clave-de-prueba"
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

    administrador=cabecera("admin@lumio.app","Uide.asu.123")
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

print("\nRESULTADO: %d/%d comprobaciones correctas"%(sum(resultados),len(resultados)))
sys.exit(0 if all(resultados) else 1)
