from sqlalchemy.orm import Mapped, mapped_column, declarative_base
from sqlalchemy import String, Integer, Text, TIMESTAMP
import datetime

Base = declarative_base()

class Usuario(Base):
    __tablename__ = "usuarios"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre_completo: Mapped[str] = mapped_column(String(255), nullable=False)
    correo_electronico: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    iglesia_o_congregacion: Mapped[str] = mapped_column(String(255), nullable=False)
    telefono: Mapped[str] = mapped_column(String(20))
    direccion: Mapped[str] = mapped_column(Text, nullable=False)
    contrasena_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    creado_en: Mapped[datetime.datetime] = mapped_column(TIMESTAMP, default=datetime.datetime.utcnow)
