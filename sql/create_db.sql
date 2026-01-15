-- SQL script to create database and students table for FMikom
CREATE DATABASE IF NOT EXISTS fmikom_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE fmikom_db;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  prodi VARCHAR(100) NOT NULL,
  angkatan INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example data
INSERT INTO students (nama, prodi, angkatan) VALUES
('Andi Wijaya','Sistem Informasi',2022),
('Budi Santoso','Informatika',2021),
('Citra Rahma','Matematika',2020);
