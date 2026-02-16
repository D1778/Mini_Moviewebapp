-- Run this in MySQL (e.g. MySQL Workbench or: mysql -u root -p < setup-database.sql)
-- 1. Create database and user (adjust password)
CREATE DATABASE IF NOT EXISTS userdb;
CREATE USER IF NOT EXISTS 'nodeuser'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON userdb.* TO 'nodeuser'@'localhost';
FLUSH PRIVILEGES;

USE userdb;

-- 2. Create users table (stores movies: name=title, email=director, phone=year)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) DEFAULT '',
  phone VARCHAR(255) DEFAULT '',
  profile_picture VARCHAR(255) DEFAULT ''
);
