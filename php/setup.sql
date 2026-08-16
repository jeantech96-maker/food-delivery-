-- FastFood Delivery - Database Setup
-- Execute este arquivo no MySQL para criar o banco de dados e tabelas

CREATE DATABASE IF NOT EXISTS fastfood_delivery CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fastfood_delivery;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50),
    image VARCHAR(500)
);

-- Restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(50),
    rating DECIMAL(2,1) DEFAULT 4.0,
    delivery_time VARCHAR(50),
    delivery_fee DECIMAL(10,2) DEFAULT 5.99,
    min_order DECIMAL(10,2) DEFAULT 15.00,
    image VARCHAR(500),
    logo VARCHAR(500),
    banner VARCHAR(500),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Dishes table
CREATE TABLE IF NOT EXISTS dishes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    restaurant_id INT NOT NULL,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(500),
    category VARCHAR(100),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NOT NULL,
    restaurant_id INT,
    total DECIMAL(10,2) NOT NULL,
    address TEXT,
    payment_method VARCHAR(50) DEFAULT 'card',
    status VARCHAR(50) DEFAULT 'preparing',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    dish_id INT,
    name VARCHAR(200),
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- Insert sample categories
INSERT IGNORE INTO categories (id, name, icon, image) VALUES
('brasileira', 'Brasileira', 'fa-drumstick-bite', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200'),
('italiana', 'Italiana', 'fa-pizza-slice', 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=200'),
('japonesa', 'Japonesa', 'fa-fish', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200'),
('fastfood', 'Fast Food', 'fa-hamburger', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200'),
('pizza', 'Pizza', 'fa-pizza-slice', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200'),
('mexicana', 'Mexicana', 'fa-pepper-hot', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200'),
('sobremesa', 'Sobremesa', 'fa-ice-cream', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200'),
('bebidas', 'Bebidas', 'fa-glass-martini-alt', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200');

-- Insert sample restaurants
INSERT IGNORE INTO restaurants (id, name, category, rating, delivery_time, delivery_fee, min_order, image, logo, banner, description) VALUES
(1, 'Burger King', 'fastfood', 4.5, '25-40 min', 5.99, 15.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200', 'Os melhores hambúrgueres grelhados na chama.'),
(2, 'Pizza Hut', 'pizza', 4.3, '35-50 min', 6.99, 20.00, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d66c?w=1200', 'Pizzas artesanais com massa fina e ingredientes frescos.'),
(3, 'Sushi Master', 'japonesa', 4.7, '30-45 min', 7.99, 25.00, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=100', 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=1200', 'Sushi fresco e autêntico direto do Japão.'),
(4, 'Cantina Italiana', 'italiana', 4.4, '40-55 min', 6.50, 18.00, 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=600', 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=100', 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=1200', 'Massas frescas e molhos caseiros italianos.'),
(5, 'Churrascaria Sul', 'brasileira', 4.6, '45-60 min', 8.99, 30.00, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=100', 'https://images.unsplash.com/photo-1544025162-d76690b60944?w=1200', 'Carnes nobres grelhadas no ponto certo.'),
(6, 'Taco Loco', 'mexicana', 4.2, '20-35 min', 4.99, 12.00, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=100', 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200', 'Tacos, burritos e nachos com sabor mexicano autêntico.');

-- Insert sample dishes
INSERT IGNORE INTO dishes (id, restaurant_id, name, description, price, image, category) VALUES
(101, 1, 'Whopper', 'Hambúrguer de carne grelhada, queijo, alface, tomate e maionese.', 24.90, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', 'Lanches'),
(102, 1, 'Big King', 'Dois hambúrgueres, queijo, picles, cebola e molho especial.', 29.90, 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400', 'Lanches'),
(103, 1, 'Batata Frita Grande', 'Batatas fritas crocantes e douradas.', 12.90, 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400', 'Acompanhamentos'),
(104, 1, 'Milk Shake', 'Milk shake cremoso de chocolate, morango ou baunilha.', 14.90, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400', 'Bebidas'),
(201, 2, 'Pizza Pepperoni', 'Molho de tomate, mussarela e pepperoni.', 49.90, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', 'Pizzas'),
(202, 2, 'Pizza Margherita', 'Molho de tomate, mussarela de búfala e manjericão fresco.', 44.90, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d66c?w=400', 'Pizzas'),
(203, 2, 'Pizza Quatro Queijos', 'Mussarela, parmesão, gorgonzola e provolone.', 54.90, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', 'Pizzas'),
(204, 2, 'Pizza Calabresa', 'Molho de tomate, mussarela e calabresa.', 47.90, 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', 'Pizzas'),
(301, 3, 'Combo Sushi 20 peças', 'Salmão, atum, peixe branco e camarão.', 69.90, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400', 'Combinados'),
(302, 3, 'Temaki Salmão', 'Cone de alga com arroz e salmão fresco.', 22.90, 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400', 'Temakis'),
(303, 3, 'Sashimi Mix', 'Fatias de salmão, atum e peixe branco.', 59.90, 'https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=400', 'Sashimis'),
(304, 3, 'Hot Roll', 'Rolos de salmão empanados e fritos.', 34.90, 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400', 'Hot Rolls');
