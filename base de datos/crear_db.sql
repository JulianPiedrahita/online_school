-- Script para crear la base de datos y la tabla de usuarios
-- Ejecuta esto en pgAdmin o cualquier cliente PostgreSQL

-- Crear la base de datos (ejecuta solo si no existe)
CREATE DATABASE online_school;

-- Conéctate a la base de datos online_school antes de ejecutar lo siguiente:
-- CREATE DATABASE solo se puede ejecutar fuera de la base de datos objetivo

-- Crear tabla usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(255) NOT NULL,
    correo_electronico VARCHAR(255) UNIQUE NOT NULL,
    iglesia_o_congregacion VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    direccion TEXT NOT NULL,
    contrasena_hash VARCHAR(255) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
