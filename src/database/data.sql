USE insert_coin_db;

-- Poblar categorías de usuarios
INSERT INTO user_categories (id, name) VALUES
(1, 'admin'),
(2, 'user');

-- Poblar usuarios iniciales (clave de ejemplo encriptada: 12345678)
INSERT INTO users (first_name, last_name, email, password, image, category_id) VALUES
('Héctor', 'Dauma', 'admin@insertcoin.com', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.j3.xW2L/8y7w.K8.H5r3x.8E.3yG', 'default-avatar.jpeg', 1),
('Lucas', 'Gómez', 'lucas.gamer@gmail.com', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.j3.xW2L/8y7w.K8.H5r3x.8E.3yG', 'default-avatar.jpeg', 2);

-- Poblar categorías de productos
INSERT INTO product_categories (id, name) VALUES
(1, 'Consolas'),
(2, 'Servicio Técnico'),
(3, 'Flasheos'),
(4, 'Accesorios');

-- Poblar productos iniciales de Insert Coin San Isidro
-- Poblar productos iniciales de Insert Coin San Isidro
INSERT INTO products (name, description, image, colors, price, stock, category_id) VALUES
('Consola Retro Arcade + 10.000 Juegos', 'Incluye 2 joysticks inalámbricos estilo clásico, conexión directa HDMI Full HD y garantía escrita de 6 meses.', 'consolas2.jpg', 'Negro / Clásico', 65000.00, 5, 1),
('Limpieza Profunda + Pasta Térmica PS4', 'Remoción de polvo extremo, limpieza de disipador y cambio de pasta térmica de alta conductividad.', 'service3.jpg', 'Todos los modelos PS4', 25000.00, 10, 2),
('Flasheo de Consola + Pack de Juegos', 'Liberación en 24 hs sin abrir la consola + pack de juegos a elección e instructivos paso a paso.', 'flasheos1.jpg', 'PS3 / PS4 / Switch / PSP', 30000.00, 10, 3),
('Reparación de Drift en Joysticks', 'Cambio de módulos analógicos originales en mandos de PS5 / Xbox Series para recuperar precisión.', 'joystik-despues.jpeg', 'Blanco / Negro', 18000.00, 8, 2);

