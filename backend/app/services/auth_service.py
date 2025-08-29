from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.models.schemas import UserRegister, UserLogin, Token
from app.models.db_models import Usuario
from app.core.database import SessionLocal
from app.core.security import hash_password, verify_password, create_access_token
from app.core.logging import logger

# Registro de usuario
def register_user(data: UserRegister) -> Token:
    db: Session = SessionLocal()
    if db.query(Usuario).filter(Usuario.correo_electronico == data.correo_electronico).first():
        db.close()
        logger.warning(f"Intento de registro con correo ya existente: {data.correo_electronico}")
        raise HTTPException(status_code=400, detail="El correo electrónico ya está registrado.")
    usuario = Usuario(
        nombre_completo=data.nombre_completo,
        correo_electronico=data.correo_electronico,
        iglesia_o_congregacion=data.iglesia_o_congregacion,
        telefono=data.telefono,
        direccion=data.direccion,
        contrasena_hash=hash_password(data.contrasena)
    )
    db.add(usuario)
    db.commit()
    db.refresh(usuario)
    db.close()
    logger.info(f"Usuario registrado exitosamente: {usuario.correo_electronico}")
    token = create_access_token({"user_id": usuario.id})
    return Token(access_token=token)

# Login
def authenticate_user(data: UserLogin) -> Token:
    db: Session = SessionLocal()
    usuario = db.query(Usuario).filter(Usuario.correo_electronico == data.correo_electronico).first()
    db.close()
    if not usuario or not verify_password(data.contrasena, usuario.contrasena_hash):
        logger.warning(f"Intento de login fallido para: {data.correo_electronico}")
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales inválidas")
    logger.info(f"Login exitoso para: {usuario.correo_electronico}")
    token = create_access_token({"user_id": usuario.id})
    return Token(access_token=token)

# Refresh token
def refresh_token(user: Usuario) -> Token:
    logger.info(f"Token refrescado para usuario: {user.correo_electronico}")
    token = create_access_token({"user_id": user.id})
    return Token(access_token=token)
