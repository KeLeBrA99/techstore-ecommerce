const pool = require('../config/db');
const HttpError = require('../utils/HttpError');

const PRODUCT_FIELDS = [
  'name',
  'brand',
  'description',
  'price',
  'stock',
  'image_url',
  'category_id',
  'specs',
  'is_featured',
];

// specs llega como texto JSON desde el formulario o como objeto desde otros clientes.
const normalizeSpecs = (specs) => {
  if (specs === undefined || specs === null || specs === '') return null;
  return typeof specs === 'string' ? specs : JSON.stringify(specs);
};

exports.createProduct = async (req, res) => {
  const { name, brand, description, price, stock, image_url, category_id, specs, is_featured } =
    req.body;

  const [result] = await pool.query(
    'INSERT INTO products (name, brand, description, price, stock, image_url, category_id, specs, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      name,
      brand,
      description || null,
      price,
      stock,
      image_url || null,
      category_id || null,
      normalizeSpecs(specs),
      Boolean(is_featured),
    ]
  );

  res.status(201).json({
    message: 'Producto creado exitosamente',
    product_id: result.insertId,
  });
};

exports.updateProduct = async (req, res) => {
  // Solo se actualizan los campos enviados: un campo ausente no se borra.
  const fields = PRODUCT_FIELDS.filter((field) => req.body[field] !== undefined);
  if (fields.length === 0) {
    throw new HttpError(400, 'No se enviaron campos para actualizar');
  }

  const values = fields.map((field) => {
    if (field === 'specs') return normalizeSpecs(req.body.specs);
    if (field === 'category_id') return req.body.category_id || null;
    return req.body[field];
  });
  const setClause = fields.map((field) => `${field} = ?`).join(', ');

  const [result] = await pool.query(`UPDATE products SET ${setClause} WHERE id = ?`, [
    ...values,
    req.params.id,
  ]);
  if (result.affectedRows === 0) {
    throw new HttpError(404, 'Producto no encontrado');
  }

  res.json({ message: 'Producto actualizado exitosamente' });
};

exports.deleteProduct = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      throw new HttpError(404, 'Producto no encontrado');
    }
  } catch (error) {
    // order_items referencia al producto con ON DELETE RESTRICT.
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      throw new HttpError(409, 'No se puede eliminar: el producto aparece en pedidos existentes');
    }
    throw error;
  }
  res.json({ message: 'Producto eliminado exitosamente' });
};

exports.listOrders = async (req, res) => {
  const [orders] = await pool.query(
    `SELECT o.*, u.name AS user_name, u.email AS user_email,
       (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) AS items_count
     FROM orders o
     JOIN users u ON o.user_id = u.id
     ORDER BY o.created_at DESC`
  );
  res.json(orders);
};

exports.updateOrderStatus = async (req, res) => {
  const [result] = await pool.query('UPDATE orders SET status = ? WHERE id = ?', [
    req.body.status,
    req.params.id,
  ]);
  if (result.affectedRows === 0) {
    throw new HttpError(404, 'Pedido no encontrado');
  }
  res.json({ message: 'Estado del pedido actualizado exitosamente' });
};

exports.getStats = async (req, res) => {
  const [[users], [products], [orders], [revenue], [lowStock]] = await Promise.all([
    pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'customer'"),
    pool.query('SELECT COUNT(*) AS count FROM products'),
    pool.query('SELECT COUNT(*) AS count FROM orders'),
    pool.query("SELECT SUM(total) AS sum FROM orders WHERE status != 'cancelled'"),
    pool.query('SELECT COUNT(*) AS count FROM products WHERE stock < 10'),
  ]);

  res.json({
    total_users: users[0].count,
    total_products: products[0].count,
    total_orders: orders[0].count,
    total_revenue: revenue[0].sum || 0,
    low_stock_products: lowStock[0].count,
  });
};
