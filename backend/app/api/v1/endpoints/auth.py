from fastapi import APIRouter, Depends, HTTPException, status
from app.models.schemas import UserRegister, UserLogin, Token
from app.services.auth_service import register_user, authenticate_user, refresh_token
from app.core.security import get_current_user

router = APIRouter()

@router.post("/register", response_model=Token, summary="Registro de usuario")
def register(data: UserRegister):
    return register_user(data)

@router.post("/login", response_model=Token, summary="Inicio de sesión")
def login(data: UserLogin):
    return authenticate_user(data)

@router.post("/refresh", response_model=Token, summary="Refrescar JWT")
def refresh(user=Depends(get_current_user)):
    return refresh_token(user)
