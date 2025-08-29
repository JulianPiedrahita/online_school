# Online School Frontend

## Descripción
Frontend robusto, interactivo y seguro para la plataforma Online School. Desarrollado con React, TypeScript, Ant Design y arquitectura Atomic Design. Integrado con el backend de autenticación.

## Estructura del Proyecto
```
frontend/
├── src/
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   ├── templates/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── config/
│   ├── types/
├── package.json
├── README.md
```

## Variables de Entorno
Crea un archivo `.env` en la raíz de `frontend/` con:
```
VITE_API_URL=http://localhost:8000
```

## Instalación y Ejecución
1. Instala dependencias:
   ```bash
   npm install
   ```
2. Ejecuta la aplicación en modo desarrollo:
   ```bash
   npm run dev
   ```
3. Accede a la app en [http://localhost:5173](http://localhost:5173)

## Funcionalidades
- **Registro de Usuario:** Formulario con validación avanzada y feedback visual. Redirección a login tras registro exitoso.
- **Inicio de Sesión:** Formulario con validación y manejo de errores. Redirección a dashboard tras login exitoso.
- **Dashboard Protegido:** Página principal solo accesible si el usuario está autenticado. Muestra bienvenida y botón de logout.
- **Gestión de Estado:** Zustand para manejo global de autenticación y usuario.
- **Atomic Design:** Componentes organizados en atoms, molecules, organisms, templates y pages.
- **Seguridad:** Validación de entrada, almacenamiento seguro de JWT, protección de rutas.
- **UX:** Estados de carga, mensajes claros, accesibilidad y diseño atractivo con Ant Design.

## Desarrollo y Pruebas
- **Pruebas unitarias:** Recomendado usar @testing-library/react y Jest.
- **Optimización:** Lazy loading de rutas, memoización de componentes.
- **Documentación:** Comentarios claros y ejemplos en el código.

## Integración con Backend
- El frontend se comunica con el backend usando Axios y el JWT en las cabeceras.
- Replica las validaciones del backend para mejorar la experiencia y seguridad.

## Autoría
Arquitectura y desarrollo por un arquitecto frontend senior. Para dudas o mejoras, contacta al responsable del proyecto.
