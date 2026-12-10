from fastapi import APIRouter,Depends,HTTPException,Request,status
from sqlmodel import Session,select
from db import get_session
from models import Guardado,Imagen,Usuario
from permisos import usuario_actual,denegar
from routers.imagenes import armar
from schemas.imagen import ImagenLeer

router=APIRouter(prefix="/guardados",tags=["guardados"])

def validar_que_puede_guardar(request:Request,actual:Usuario,session:Session):
    if actual.rol=="Auditor":
        denegar(session,request,actual,"El rol Auditor es de solo lectura y no puede guardar imágenes")

@router.get("/",response_model=list[ImagenLeer])
def get_guardados(actual:Usuario=Depends(usuario_actual),session:Session=Depends(get_session)):
    statement=select(Imagen).join(Guardado,Guardado.imagen_id==Imagen.id).where(Guardado.usuario_id==actual.id).order_by(Guardado.fecha_guardado.desc())
    return [armar(imagen) for imagen in session.exec(statement).all()]

@router.post("/{imagen_id}",status_code=status.HTTP_204_NO_CONTENT)
def guardar_imagen(imagen_id:int,request:Request,actual:Usuario=Depends(usuario_actual),session:Session=Depends(get_session)):
    validar_que_puede_guardar(request,actual,session)
    if not session.get(Imagen,imagen_id):
        raise HTTPException(status_code=404,detail="Imagen no encontrada")
    ya_guardada=session.exec(select(Guardado).where(Guardado.usuario_id==actual.id,Guardado.imagen_id==imagen_id)).first()
    if not ya_guardada:
        session.add(Guardado(usuario_id=actual.id,imagen_id=imagen_id))
        session.commit()

@router.delete("/{imagen_id}",status_code=status.HTTP_204_NO_CONTENT)
def quitar_imagen_guardada(imagen_id:int,request:Request,actual:Usuario=Depends(usuario_actual),session:Session=Depends(get_session)):
    validar_que_puede_guardar(request,actual,session)
    guardado=session.exec(select(Guardado).where(Guardado.usuario_id==actual.id,Guardado.imagen_id==imagen_id)).first()
    if guardado:
        session.delete(guardado)
        session.commit()
