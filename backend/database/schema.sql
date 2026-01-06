-- Crear base de datos
CREATE DATABASE IF NOT EXISTS techstore_db;
USE techstore_db;

-- Tabla de usuarios
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    role ENUM('customer', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Tabla de categorías
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image_url VARCHAR(500),
    category_id INT,
    specs JSON,
    rating DECIMAL(2, 1) DEFAULT 0,
    reviews_count INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    INDEX idx_brand (brand),
    INDEX idx_price (price),
    INDEX idx_featured (is_featured)
);

-- Tabla de carritos
CREATE TABLE carts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Tabla de items del carrito
CREATE TABLE cart_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cart_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_product (cart_id, product_id)
);

-- Tabla de pedidos
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    payment_method VARCHAR(50),
    shipping_address TEXT NOT NULL,
    shipping_phone VARCHAR(20),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_orders (user_id),
    INDEX idx_status (status)
);

-- Tabla de items de pedidos
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    product_name VARCHAR(200),
    product_image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

-- Tabla de favoritos
CREATE TABLE favorites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_product (user_id, product_id)
);

-- Tabla de reseñas
CREATE TABLE reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_review (user_id, product_id)
);

-- Insertar categorías iniciales
INSERT INTO categories (name, description) VALUES
('Smartphones', 'Teléfonos inteligentes de última generación'),
('Accesorios', 'Accesorios para celulares'),
('Tablets', 'Tablets y dispositivos portátiles');

-- Insertar productos de ejemplo
INSERT INTO products (name, brand, description, price, stock, image_url, category_id, specs, rating, reviews_count, is_featured) VALUES
('iPhone 15 Pro Max', 'Apple', 'El smartphone más avanzado de Apple con chip A17 Pro', 1199.00, 15, 'https://images.unsplash.com/photo-1696446702811-1ea0f09456ea?w=400', 1, 
'{"storage": "256GB", "color": "Titanio Azul", "chip": "A17 Pro", "camera": "48MP", "screen": "6.7 pulgadas"}', 
4.9, 1250, TRUE),

('Samsung Galaxy S24 Ultra', 'Samsung', 'Smartphone premium con S Pen y cámara de 200MP', 1099.00, 23, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', 1,
'{"storage": "512GB", "color": "Negro Titanio", "chip": "Snapdragon 8 Gen 3", "camera": "200MP", "screen": "6.8 pulgadas"}',
4.8, 980, TRUE),

('Google Pixel 8 Pro', 'Google', 'Fotografía profesional con IA de Google', 899.00, 18, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400', 1,
'{"storage": "256GB", "color": "Porcelana", "chip": "Google Tensor G3", "camera": "50MP", "screen": "6.7 pulgadas"}',
4.7, 756, TRUE),

('OnePlus 12', 'OnePlus', 'Velocidad extrema con carga rápida de 100W', 799.00, 31, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', 1,
'{"storage": "256GB", "color": "Verde Flowy", "chip": "Snapdragon 8 Gen 3", "camera": "50MP", "screen": "6.82 pulgadas"}',
4.6, 542, FALSE),

('Xiaomi 14 Pro', 'Xiaomi', 'Potencia y elegancia con cámara Leica', 749.00, 27, 'https://images.unsplash.com/photo-1592286927505-ed0915f5e8fd?w=400', 1,
'{"storage": "512GB", "color": "Negro Jade", "chip": "Snapdragon 8 Gen 3", "camera": "50MP", "screen": "6.73 pulgadas"}',
4.5, 623, FALSE),

('iPhone 14 Pro', 'Apple', 'Chip A16 Bionic con Dynamic Island', 999.00, 12, 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=400', 1,
'{"storage": "128GB", "color": "Morado Oscuro", "chip": "A16 Bionic", "camera": "48MP", "screen": "6.1 pulgadas"}',
4.8, 2100, TRUE),

('Samsung Galaxy Z Fold 5', 'Samsung', 'Smartphone plegable con doble pantalla', 1799.00, 8, 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400', 1,
'{"storage": "512GB", "color": "Negro Phantom", "chip": "Snapdragon 8 Gen 2", "camera": "50MP", "screen": "7.6 pulgadas desplegado"}',
4.7, 445, TRUE),

('Google Pixel 7a', 'Google', 'El mejor Pixel calidad-precio', 499.00, 42, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400', 1,
'{"storage": "128GB", "color": "Azul Mar", "chip": "Google Tensor G2", "camera": "64MP", "screen": "6.1 pulgadas"}',
4.4, 887, FALSE);

-- Crear usuario admin de prueba (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin', 'admin@techstore.com', '$2b$10$YourHashedPasswordHere', 'admin');

-- Crear usuario de prueba (password: test123)
INSERT INTO users (name, email, password, phone, address) VALUES
('Usuario Test', 'test@techstore.com', '$2b$10$YourHashedPasswordHere', '+57 300 123 4567', 'Calle 123 #45-67, Bogotá');

-- Índices adicionales para optimización
CREATE INDEX idx_product_name ON products(name);
CREATE INDEX idx_order_date ON orders(created_at);
CREATE INDEX idx_cart_updated ON carts(updated_at);