# Online School Backend

## Descripción
Servicio de autenticación de usuarios robusto, escalable y seguro usando FastAPI, PostgreSQL, SQLAlchemy, JWT y bcrypt. Arquitectura limpia y lista para producción.

## Estructura del Proyecto
```
backend/
├── app/
│   ├── api/v1/endpoints/
│   ├── services/
│   ├── models/
│   └── core/
├── Dockerfile
├── .dockerignore
├── pyproject.toml
├── schema.sql
└── README.md
```

## Variables de Entorno
Crea un archivo `.env` en la raíz de `backend/` con:
Crea un archivo `.env` en la raíz de `backend/` con:
DATABASE_URL=postgresql://usuario:password@host:puerto/dbname
SECRET_KEY=tu_clave_secreta
JWT_EXPIRE_MINUTES=30
```

## Levantar el Proyecto
1. Instala [Poetry](https://python-poetry.org/docs/#installation).
2. Instala dependencias:
   ```bash
   poetry install
   ```
3. Configura la base de datos PostgreSQL y ejecuta `schema.sql`.
4. Ejecuta el servidor:
   ```bash
   uvicorn app.main:app --reload
   ```
5. Documentación automática en `/docs` (Swagger UI).

## Docker
```bash
docker build -t online-school-backend .
docker run --env-file .env -p 8000:8000 online-school-backend
```

## Despliegue en GCP
- **Cloud Run**: Ideal para desplegar el backend sin gestionar servidores.
## Arquitectura
- **app/api/v1/endpoints/**: Endpoints REST (registro, login, refresh).
## Pruebas
```bash
pytest
```

## Autor
Arquitectura y desarrollo por un arquitecto senior Python.


# Online School Backend

## Descripción General
Backend robusto, escalable y seguro para autenticación de usuarios, desarrollado con FastAPI, PostgreSQL, SQLAlchemy, JWT y bcrypt. Implementa arquitectura limpia, buenas prácticas OWASP y protección contra abusos.

## Estructura del Proyecto
```
backend/
├── app/
│   ├── api/v1/endpoints/   # Endpoints REST (registro, login, refresh)
│   ├── services/           # Lógica de negocio y autenticación
│   ├── models/             # Modelos Pydantic y SQLAlchemy
│   └── core/               # Configuración, seguridad, dependencias, logging, rate limiting
├── Dockerfile              # Imagen optimizada para producción
├── .dockerignore           # Archivos ignorados en la imagen
├── pyproject.toml          # Dependencias gestionadas con Poetry
├── schema.sql              # Esquema de la base de datos PostgreSQL
└── README.md               # Documentación
```

## Variables de Entorno
Crea un archivo `.env` en la raíz de `backend/` con:
```
DATABASE_URL=postgresql://usuario:password@host:puerto/dbname
SECRET_KEY=tu_clave_secreta
JWT_EXPIRE_MINUTES=30
```

## Instalación y Ejecución
1. Instala [Poetry](https://python-poetry.org/docs/#installation).
2. Instala dependencias:
   ```bash
   poetry install
   ```
3. Configura la base de datos PostgreSQL y ejecuta `schema.sql`.
4. Ejecuta el servidor:
   ```bash
   uvicorn app.main:app --reload
   ```
5. Accede a la documentación automática en `/docs` (Swagger UI).

## Docker
```bash
docker build -t online-school-backend .
docker run --env-file .env -p 8000:8000 online-school-backend
```

## Despliegue en GCP
- **Cloud Run**: Despliegue sin gestión de servidores, escalabilidad automática.
- **Cloud SQL**: Base de datos PostgreSQL gestionada y segura.
- **Cloud Logging**: Monitoreo y centralización de logs.
- **Cloud Secrets Manager**: Gestión segura de variables sensibles.

## Seguridad y Buenas Prácticas OWASP
- Contraseñas hasheadas con bcrypt y salt aleatorio.
- JWT con expiración y clave secreta en variable de entorno.
- Validación estricta de entradas (Pydantic, regex en contraseñas).
- Emails únicos en la base de datos.
- Manejo seguro de errores y excepciones.
- Variables sensibles gestionadas con dotenv.
- Endpoints protegidos con dependencias FastAPI.
- Rate limiting para evitar abusos y ataques de fuerza bruta.
- Logging de eventos importantes (registro, login, intentos fallidos, refresh de token).

## Rate Limiting
El backend limita el número de solicitudes por usuario/IP para proteger contra abusos:
- Por defecto: 10 solicitudes por minuto por IP.
- Si se excede el límite, se retorna HTTP 429 (Too Many Requests).
- Configurable en `app/core/rate_limit.py` y en el arranque de la app.

## Logging (Registro de Eventos)
Todos los eventos importantes (registro, login, intentos fallidos, refresh de token) se registran automáticamente:
- Los logs se guardan en la consola por defecto.
- Formato: `[fecha] [nivel] nombre: mensaje`
- Ejemplo de eventos registrados:
  - Registro exitoso de usuario
  - Intento de registro con correo existente
  - Login exitoso
  - Intento de login fallido
  - Token refrescado

### ¿Cómo consultar los logs?
1. **En desarrollo:**
   - Los logs aparecen en la terminal donde ejecutas el servidor (`uvicorn app.main:app --reload`).
   - Puedes filtrar por nivel (INFO, WARNING) usando herramientas como `grep`.
2. **En producción/Docker:**
   - Los logs se muestran en la salida estándar del contenedor.
   - Para ver los logs:
     ```bash
     docker logs <container_id>
     ```
3. **En GCP (Cloud Run):**
   - Los logs se integran automáticamente con Cloud Logging.
   - Puedes consultarlos desde la consola de GCP, filtrar por servicio, nivel y fecha.

## Pruebas
Ejecuta las pruebas automáticas con:
```bash
pytest
```

## Endpoints Principales
- `POST /auth/register`: Registro de usuario. Valida todos los campos y requisitos de seguridad.
- `POST /auth/login`: Inicio de sesión. Retorna JWT si las credenciales son correctas.
- `POST /auth/refresh`: Refresca el JWT. Protegido, requiere autenticación.

## Arquitectura y Módulos
- **app/api/v1/endpoints/**: Endpoints REST.
- **app/services/**: Lógica de negocio y autenticación.
- **app/models/**: Modelos Pydantic y SQLAlchemy.
- **app/core/**: Configuración, seguridad, logging, rate limiting, dependencias.

## Recomendaciones de Seguridad Adicionales
- Usar HTTPS en producción.
- Limitar intentos de login y monitorear accesos.
- Auditar y revisar logs periódicamente.
- Actualizar dependencias regularmente.
- Proteger variables sensibles y credenciales.

## Autoría y Contacto
Arquitectura y desarrollo por un arquitecto senior Python. Para dudas o mejoras, contacta al responsable del proyecto.
