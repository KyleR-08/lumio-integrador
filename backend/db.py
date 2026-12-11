import os,secrets
from sqlmodel import SQLModel,Session,create_engine,select,text
from models import Categoria,Usuario
from auth import hash_contrasena

ruta=os.getenv("LUMIO_DB") or os.path.join(os.path.dirname(__file__),"lumio.db")
sqlite_url="sqlite:///"+ruta
engine=create_engine(sqlite_url)

def proteger_auditoria():
    # RS-10: la base rechaza modificar o borrar eventos y sus sellos
    with engine.begin() as conexion:
        for tabla in ("eventoauditoria","selloauditoria"):
            for operacion in ("UPDATE","DELETE"):
                conexion.execute(text("CREATE TRIGGER IF NOT EXISTS "+tabla+"_sin_"+operacion.lower()+" BEFORE "+operacion+" ON "+tabla+" BEGIN SELECT RAISE(ABORT,'El registro de auditoria no se puede modificar'); END"))

def create_db():
    SQLModel.metadata.create_all(engine)
    proteger_auditoria()
    with Session(engine) as session:
        if not session.exec(select(Categoria)).first():
            session.add(Categoria(nombre="Arte",descripcion="Pinturas, esculturas e ilustraciones"))
            session.add(Categoria(nombre="Hogar",descripcion="Interiores y decoración"))
            session.add(Categoria(nombre="Viajes",descripcion="Paisajes y lugares"))
            session.add(Categoria(nombre="Arquitectura",descripcion="Edificios y espacios"))
        if not session.exec(select(Usuario)).first():
            clave=os.getenv("LUMIO_ADMIN_CLAVE")
            if not clave:
                clave=secrets.token_urlsafe(12)
                print("Clave inicial de admin@lumio.app (solo se muestra esta vez): "+clave,flush=True)
            session.add(Usuario(nombre="Administrador Lumio",correo="admin@lumio.app",contrasena=hash_contrasena(clave),rol="Administrador",estado="Activo"))
        session.commit()

def get_session():
    with Session(engine) as session:
        yield session
