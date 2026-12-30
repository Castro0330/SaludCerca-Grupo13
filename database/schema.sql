-- SaludCerca, Fase 3. Ejecutar con MySQL o MariaDB.
CREATE DATABASE IF NOT EXISTS saludcerca
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE saludcerca;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    nombre_usuario VARCHAR(64) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS citas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre_paciente VARCHAR(120) NOT NULL,
    correo VARCHAR(254) NOT NULL,
    telefono VARCHAR(30) NOT NULL,
    especialidad VARCHAR(100) NOT NULL,
    fecha_preferida DATE NOT NULL,
    motivo TEXT NULL
) ENGINE=InnoDB;
