// backend/server.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'techstore_secret_2024';

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de base de datos
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'techstore_db',
  charset: 'utf8mb4', // <--- AÑADE ESTA LÍNEA
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// ========== RUTAS DE AUTENTICACIÓN ==========

// Registro
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nombre, email y contraseña son requeridos' });
    }

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    // --- MODIFICACIÓN AQUÍ ---
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hashedPassword, phone || null, address || null, 'customer'] // 'customer' por defecto
    );

    // Crear carrito para el usuario
    await pool.query('INSERT INTO carts (user_id) VALUES (?)', [result.insertId]);

    // --- MODIFICACIÓN AQUÍ ---
    const token = jwt.sign(
        { id: result.insertId, email, role: 'customer' }, 
        JWT_SECRET, 
        { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      token,
      user: { id: result.insertId, name, email, phone, address }
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error al obtener marcas' });
  }
});

// ========== RUTAS DE CARRITO ==========

// Obtener carrito del usuario
app.get('/api/cart', authenticateToken, async (req, res) => {
  try {
    const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    
    if (cart.length === 0) {
      const [newCart] = await pool.query('INSERT INTO carts (user_id) VALUES (?)', [req.user.id]);
      return res.json({ items: [], total: 0 });
    }

    const [items] = await pool.query(`
      SELECT ci.*, p.name, p.image_url, p.stock, p.brand 
      FROM cart_items ci 
      JOIN products p ON ci.product_id = p.id 
      WHERE ci.cart_id = ?
    `, [cart[0].id]);

    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({ items, total });
  } catch (error) {
    console.error('Error al obtener carrito:', error);
    res.status(500).json({ error: 'Error al obtener carrito' });
  }
});

// Agregar producto al carrito
app.post('/api/cart', authenticateToken, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;

    const [product] = await pool.query('SELECT * FROM products WHERE id = ?', [product_id]);
    if (product.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    if (product[0].stock < quantity) {
      return res.status(400).json({ error: 'Stock insuficiente' });
    }

    const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    let cartId;

    if (cart.length === 0) {
      const [newCart] = await pool.query('INSERT INTO carts (user_id) VALUES (?)', [req.user.id]);
      cartId = newCart.insertId;
    } else {
      cartId = cart[0].id;
    }

    const [existing] = await pool.query(
      'SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?',
      [cartId, product_id]
    );

    if (existing.length > 0) {
      await pool.query(
        'UPDATE cart_items SET quantity = quantity + ? WHERE cart_id = ? AND product_id = ?',
        [quantity, cartId, product_id]
      );
    } else {
      await pool.query(
        'INSERT INTO cart_items (cart_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [cartId, product_id, quantity, product[0].price]
      );
    }

    res.json({ message: 'Producto agregado al carrito' });
  } catch (error) {
    console.error('Error al agregar al carrito:', error);
    res.status(500).json({ error: 'Error al agregar al carrito' });
  }
});

// Actualizar cantidad en el carrito
app.put('/api/cart/:itemId', authenticateToken, async (req, res) => {
  try {
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ error: 'La cantidad debe ser mayor a 0' });
    }

    const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    if (cart.length === 0) {
      return res.status(404).json({ error: 'Carrito no encontrado' });
    }

    await pool.query(
      'UPDATE cart_items SET quantity = ? WHERE id = ? AND cart_id = ?',
      [quantity, req.params.itemId, cart[0].id]
    );

    res.json({ message: 'Cantidad actualizada' });
  } catch (error) {
    console.error('Error al actualizar carrito:', error);
    res.status(500).json({ error: 'Error al actualizar carrito' });
  }
});

// Eliminar item del carrito
app.delete('/api/cart/:itemId', authenticateToken, async (req, res) => {
  try {
    const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    if (cart.length === 0) {
      return res.status(404).json({ error: 'Carrito no encontrado' });
    }

    await pool.query('DELETE FROM cart_items WHERE id = ? AND cart_id = ?', [req.params.itemId, cart[0].id]);

    res.json({ message: 'Producto eliminado del carrito' });
  } catch (error) {
    console.error('Error al eliminar del carrito:', error);
    res.status(500).json({ error: 'Error al eliminar del carrito' });
  }
});

// Vaciar carrito
app.delete('/api/cart', authenticateToken, async (req, res) => {
  try {
    const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    if (cart.length === 0) {
      return res.status(404).json({ error: 'Carrito no encontrado' });
    }

    await pool.query('DELETE FROM cart_items WHERE cart_id = ?', [cart[0].id]);

    res.json({ message: 'Carrito vaciado' });
  } catch (error) {
    console.error('Error al vaciar carrito:', error);
    res.status(500).json({ error: 'Error al vaciar carrito' });
  }
});

// ========== RUTAS DE PEDIDOS ==========

// Crear pedido
app.post('/api/orders', authenticateToken, async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    const { shipping_address, shipping_phone, payment_method, notes } = req.body;

    if (!shipping_address || !shipping_phone) {
      return res.status(400).json({ error: 'Dirección y teléfono son requeridos' });
    }

    // Obtener carrito
    const [cart] = await connection.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    if (cart.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: 'Carrito no encontrado' });
    }

    const [items] = await connection.query(`
      SELECT ci.*, p.name, p.image_url, p.stock 
      FROM cart_items ci 
      JOIN products p ON ci.product_id = p.id 
      WHERE ci.cart_id = ?
    `, [cart[0].id]);

    if (items.length === 0) {
      await connection.rollback();
      return res.status(400).json({ error: 'El carrito está vacío' });
    }

    // Verificar stock
    for (const item of items) {
      if (item.stock < item.quantity) {
        await connection.rollback();
        return res.status(400).json({ error: `Stock insuficiente para ${item.name}` });
      }
    }

    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Crear pedido
    const [order] = await connection.query(
      'INSERT INTO orders (user_id, total, shipping_address, shipping_phone, payment_method, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, total, shipping_address, shipping_phone, payment_method || 'pending', notes || null]
    );

    // Insertar items del pedido
    for (const item of items) {
      await connection.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price, product_name, product_image) VALUES (?, ?, ?, ?, ?, ?)',
        [order.insertId, item.product_id, item.quantity, item.price, item.name, item.image_url]
      );

      // Actualizar stock
      await connection.query(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Vaciar carrito
    await connection.query('DELETE FROM cart_items WHERE cart_id = ?', [cart[0].id]);

    await connection.commit();

    res.status(201).json({
      message: 'Pedido creado exitosamente',
      order_id: order.insertId,
      total
    });
  } catch (error) {
    await connection.rollback();
    console.error('Error al crear pedido:', error);
    res.status(500).json({ error: 'Error al crear pedido' });
  } finally {
    connection.release();
  }
});

// Obtener pedidos del usuario
app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const [orders] = await pool.query(`
      SELECT o.*, 
        (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as items_count
      FROM orders o 
      WHERE o.user_id = ? 
      ORDER BY o.created_at DESC
    `, [req.user.id]);

    res.json(orders);
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
});

// Obtener detalle de un pedido
app.get('/api/orders/:id', authenticateToken, async (req, res) => {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (orders.length === 0) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    const [items] = await pool.query(
      'SELECT * FROM order_items WHERE order_id = ?',
      [req.params.id]
    );

    res.json({ ...orders[0], items });
  } catch (error) {
    console.error('Error al obtener detalle del pedido:', error);
    res.status(500).json({ error: 'Error al obtener detalle del pedido' });
  }
});

// ========== RUTAS DE FAVORITOS ==========

// Obtener favoritos del usuario
app.get('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const [favorites] = await pool.query(`
      SELECT p.* 
      FROM favorites f 
      JOIN products p ON f.product_id = p.id 
      WHERE f.user_id = ?
    `, [req.user.id]);

    res.json(favorites);
  } catch (error) {
    console.error('Error al obtener favoritos:', error);
    res.status(500).json({ error: 'Error al obtener favoritos' });
  }
});

// Agregar a favoritos
app.post('/api/favorites', authenticateToken, async (req, res) => {
  try {
    const { product_id } = req.body;

    const [product] = await pool.query('SELECT id FROM products WHERE id = ?', [product_id]);
    if (product.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    await pool.query(
      'INSERT IGNORE INTO favorites (user_id, product_id) VALUES (?, ?)',
      [req.user.id, product_id]
    );

    res.json({ message: 'Producto agregado a favoritos' });
  } catch (error) {
    console.error('Error al agregar a favoritos:', error);
    res.status(500).json({ error: 'Error al agregar a favoritos' });
  }
});

// Eliminar de favoritos
app.delete('/api/favorites/:productId', authenticateToken, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM favorites WHERE user_id = ? AND product_id = ?',
      [req.user.id, req.params.productId]
    );

    res.json({ message: 'Producto eliminado de favoritos' });
  } catch (error) {
    console.error('Error al eliminar de favoritos:', error);
    res.status(500).json({ error: 'Error al eliminar de favoritos' });
  }
});

// ========== RUTA DE PRUEBA ==========
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'TechStore API funcionando correctamente' });
});
// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const user = users[0];
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
  { id: user.id, email: user.email, role: user.role }, 
  JWT_SECRET, 
  { expiresIn: '7d' }
);

    res.json({
      message: 'Login exitoso',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Obtener perfil
app.get('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, phone, address, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
});

// Actualizar perfil
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    await pool.query(
      'UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?',
      [name, phone, address, req.user.id]
    );

    res.json({ message: 'Perfil actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({ error: 'Error al actualizar perfil' });
  }
});

// ========== RUTAS DE PRODUCTOS ==========

// Obtener todos los productos
app.get('/api/products', async (req, res) => {
  try {
    const { brand, minPrice, maxPrice, search, sort } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (brand) {
      query += ' AND brand = ?';
      params.push(brand);
    }

    if (minPrice) {
      query += ' AND price >= ?';
      params.push(minPrice);
    }

    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(maxPrice);
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (sort === 'price-asc') {
      query += ' ORDER BY price ASC';
    } else if (sort === 'price-desc') {
      query += ' ORDER BY price DESC';
    } else if (sort === 'rating') {
      query += ' ORDER BY rating DESC';
    } else {
      query += ' ORDER BY is_featured DESC, created_at DESC';
    }

    const [products] = await pool.query(query, params);
    res.json(products);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// Obtener producto por ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const [products] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    
    if (products.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(products[0]);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});

// Obtener marcas disponibles
app.get('/api/products/brands/list', async (req, res) => {
  try {
    const [brands] = await pool.query('SELECT DISTINCT brand FROM products ORDER BY brand');
    res.json(brands.map(b => b.brand));
  } catch (error) {
    console.error('Error al obtener marcas:', error);
    // Esta es la línea que estaba incompleta
    res.status(500).json({ error: 'Error al obtener marcas' });
  }
});
// ========== MIDDLEWARE DE ADMIN ==========
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado. Se requiere rol de administrador' });
  }
  next();
};

// ========== RUTAS DE ADMINISTRACIÓN - PRODUCTOS ==========

// Crear producto (solo admin)
app.post('/api/admin/products', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { name, brand, description, price, stock, image_url, category_id, specs, is_featured } = req.body;

    if (!name || !brand || !price || stock === undefined) {
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }

    const specsJson = typeof specs === 'string' ? specs : JSON.stringify(specs);

    const [result] = await pool.query(
      'INSERT INTO products (name, brand, description, price, stock, image_url, category_id, specs, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, brand, description || null, price, stock, image_url || null, category_id || null, specsJson, is_featured || false]
    );

    res.status(201).json({
      message: 'Producto creado exitosamente',
      product_id: result.insertId
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

// Actualizar producto (solo admin)
app.put('/api/admin/products/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { name, brand, description, price, stock, image_url, category_id, specs, is_featured } = req.body;

    const specsJson = typeof specs === 'string' ? specs : JSON.stringify(specs);

    await pool.query(
      'UPDATE products SET name = ?, brand = ?, description = ?, price = ?, stock = ?, image_url = ?, category_id = ?, specs = ?, is_featured = ? WHERE id = ?',
      [name, brand, description, price, stock, image_url, category_id, specsJson, is_featured, req.params.id]
    );

    res.json({ message: 'Producto actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
});

// Eliminar producto (solo admin)
app.delete('/api/admin/products/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Producto eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});

// ========== RUTAS DE ADMINISTRACIÓN - PEDIDOS ==========

// Obtener todos los pedidos (solo admin)
app.get('/api/admin/orders', authenticateToken, isAdmin, async (req, res) => {
  try {
    const [orders] = await pool.query(`
      SELECT o.*, u.name as user_name, u.email as user_email,
        (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as items_count
      FROM orders o 
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `);

    res.json(orders);
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
});

// Actualizar estado de pedido (solo admin)
app.put('/api/admin/orders/:id/status', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Estado inválido' });
    }

    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);

    res.json({ message: 'Estado del pedido actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    res.status(500).json({ error: 'Error al actualizar estado del pedido' });
  }
});

// Obtener estadísticas (solo admin)
app.get('/api/admin/stats', authenticateToken, isAdmin, async (req, res) => {
  try {
    const [totalUsers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE role = "customer"');
    const [totalProducts] = await pool.query('SELECT COUNT(*) as count FROM products');
    const [totalOrders] = await pool.query('SELECT COUNT(*) as count FROM orders');
    const [totalRevenue] = await pool.query('SELECT SUM(total) as sum FROM orders WHERE status != "cancelled"');
    const [lowStock] = await pool.query('SELECT COUNT(*) as count FROM products WHERE stock < 10');

    res.json({
      total_users: totalUsers[0].count,
      total_products: totalProducts[0].count,
      total_orders: totalOrders[0].count,
      total_revenue: totalRevenue[0].sum || 0,
      low_stock_products: lowStock[0].count
    });
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

// ========== MANEJO DE ERRORES ==========
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Base de datos: ${process.env.DB_NAME || 'techstore_db'}`);
});
