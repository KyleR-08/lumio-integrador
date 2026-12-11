import hashlib
import hmac
import json
import logging
import os
import threading
from datetime import datetime,timedelta,timezone
from sqlmodel import Session,select
from models import EventoAuditoria,SelloAuditoria

# CS-07: registro de auditoría de la aplicación (eventos de negocio de Lumio).
# No reemplaza a AWS CloudTrail: CloudTrail registra llamadas a la API de AWS (S3, IAM),
# este registro guarda quién hizo qué dentro de Lumio. Nunca se guardan contraseñas ni tokens.
log=logging.getLogger("lumio.auditoria")
candado=threading.Lock()

# CS-08: reglas de alerta
UMBRAL_DENEGADOS=5
VENTANA_ALERTA=timedelta(minutes=10)

def clave_sello():
    from auth import CLAVE
    propia=os.getenv("LUMIO_AUDIT_KEY")
    return propia.encode() if propia else CLAVE

def calcular_huella(evento:EventoAuditoria,anterior:str):
    # RS-10: cada huella depende del evento y de la huella anterior (cadena HMAC-SHA256)
    fecha=evento.fecha_hora.replace(tzinfo=None).isoformat(sep=" ",timespec="microseconds")
    datos=json.dumps([anterior,evento.id,fecha,evento.usuario_id,evento.correo,evento.accion,evento.resultado,evento.recurso,evento.ip,evento.detalle])
    return hmac.new(clave_sello(),datos.encode(),hashlib.sha256).hexdigest()

def guardar_sellado(session:Session,evento:EventoAuditoria):
    with candado:
        ultimo=session.exec(select(SelloAuditoria).order_by(SelloAuditoria.evento_id.desc())).first()
        anterior=ultimo.huella if ultimo else ""
        session.add(evento)
        session.flush()
        session.add(SelloAuditoria(evento_id=evento.id,huella=calcular_huella(evento,anterior)))
        session.commit()

def verificar_integridad(session:Session):
    eventos={e.id:e for e in session.exec(select(EventoAuditoria)).all()}
    sellos={s.evento_id:s.huella for s in session.exec(select(SelloAuditoria)).all()}
    primero=min(sellos) if sellos else None
    anterior=""
    alterados=[]
    anteriores_sin_sello=0
    for numero in sorted(set(eventos)|set(sellos)):
        if numero not in sellos:
            if primero is None or numero<primero:
                anteriores_sin_sello+=1
            else:
                alterados.append(numero)
            continue
        if numero not in eventos or not hmac.compare_digest(calcular_huella(eventos[numero],anterior),sellos[numero]):
            alterados.append(numero)
        anterior=sellos[numero]
    return {"integra":not alterados,"eventos":len(eventos),"sellados":len(sellos),"sin_sello_anteriores":anteriores_sin_sello,"alterados":alterados}

def revisar_alertas(session:Session,evento:EventoAuditoria):
    desde=datetime.now(timezone.utc)-VENTANA_ALERTA
    if evento.accion=="LOGIN_BLOQUEADO":
        regla,origen="Cuenta bloqueada por intentos fallidos",evento.correo
    elif evento.accion=="ACCESO_DENEGADO":
        regla,origen="Accesos denegados repetidos",evento.ip
        statement=select(EventoAuditoria).where(EventoAuditoria.accion=="ACCESO_DENEGADO",EventoAuditoria.ip==evento.ip,EventoAuditoria.fecha_hora>=desde)
        if len(session.exec(statement).all())<UMBRAL_DENEGADOS:
            return
    else:
        return
    detalle=regla+": "+(origen or "origen desconocido")
    repetida=select(EventoAuditoria).where(EventoAuditoria.accion=="ALERTA_SEGURIDAD",EventoAuditoria.detalle==detalle,EventoAuditoria.fecha_hora>=desde)
    if session.exec(repetida).first():
        return
    registrar(session,"ALERTA_SEGURIDAD","ALERTA",correo=evento.correo,usuario_id=evento.usuario_id,recurso=evento.recurso,ip=evento.ip,detalle=detalle)

def registrar(session:Session,accion:str,resultado:str,correo:str="",usuario_id:int=None,recurso:str="",ip:str="",detalle:str=""):
    evento=EventoAuditoria(accion=accion,resultado=resultado,correo=correo or "",usuario_id=usuario_id,recurso=recurso,ip=ip,detalle=detalle)
    guardar_sellado(session,evento)
    log.warning("AUDITORIA accion=%s resultado=%s correo=%s usuario_id=%s recurso=%s ip=%s detalle=%s",accion,resultado,correo,usuario_id,recurso,ip,detalle)
    revisar_alertas(session,evento)
