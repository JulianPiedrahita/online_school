from pydantic import BaseModel, EmailStr, Field, validator
import re

class UserRegister(BaseModel):
    nombre_completo: str = Field(..., min_length=3, max_length=255)
    correo_electronico: EmailStr
    iglesia_o_congregacion: str = Field(..., min_length=2, max_length=255)
    telefono: str = Field(..., min_length=7, max_length=20)
    direccion: str = Field(..., min_length=5, max_length=255)
    contrasena: str = Field(..., min_length=8)

    @validator('contrasena')
    def password_strength(cls, v):
        if (len(v) < 8 or
            not re.search(r'[A-Z]', v) or
            not re.search(r'[0-9]', v) or
            not re.search(r'[!@#$%^&*()]', v)):
            raise ValueError('La contraseña debe tener mínimo 8 caracteres, una mayúscula, un número y un carácter especial.')
        return v

class UserLogin(BaseModel):
    correo_electronico: EmailStr
    contrasena: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
