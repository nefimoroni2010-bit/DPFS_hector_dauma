DROP DATABASE IF EXISTS insert_coin_db;
CREATE DATABASE insert_coin_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE insert_coin_db;

-- 1. Tabla secundaria: Categorías de usuarios
CREATE TABLE user_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. Tabla principal: Usuarios
CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    image VARCHAR(255) NOT NULL DEFAULT 'default-avatar.jpeg',
    category_id INT UNSIGNED NOT NULL DEFAULT 2,
    CONSTRAINT fk_users_category FOREIGN KEY (category_id) REFERENCES user_categories(id)
);

-- 3. Tabla secundaria: Categorías de productos
CREATE TABLE product_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- 4. Tabla principal: Productos
CREATE TABLE products (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255) NOT NULL DEFAULT 'consolas2.jpg',
    colors VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 1,
    category_id INT UNSIGNED NOT NULL,
    CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES product_categories(id)
);
