const pool = require('../config/db');
const HttpError = require('../utils/HttpError');

exports.create = async (req, res) => {
  const { shipping_address, shipping_phone, payment_method, notes } = req.body;
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [cart] = await connection.query('SELECT id FROM carts WHERE user_id = ?', [req.user.id]);
    if (cart.length === 0) {
      throw new HttpError(404, 'Carrito no encontrado');
    }

    // FOR UPDATE bloquea las filas de producto hasta el commit: dos compras
    // simultáneas del último artículo no pueden pasar ambas la validación de stock.
    const [items] = await connection.query(
      `SELECT ci.*, p.name, p.image_url, p.stock
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.cart_id = ?
       FOR UPDATE`,
      [cart[0].id]
    );
    if (items.length === 0) {
      throw new HttpError(400, 'El carrito está vacío');
    }

    for (const item of items) {
      if (item.stock < item.quantity) {
        throw new HttpError(400, `Stock insuficiente para ${item.name}`);
      }
    }

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const [order] = await connection.query(
      'INSERT INTO orders (user_id, total, shipping_address, shipping_phone, payment_method, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, total, shipping_address, shipping_phone, payment_method || 'pending', notes || null]
    );

    for (const item of items) {
      await connection.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price, product_name, product_image) VALUES (?, ?, ?, ?, ?, ?)',
        [order.insertId, item.product_id, item.quantity, item.price, item.name, item.image_url]
      );
      await connection.query('UPDATE products SET stock = stock - ? WHERE id = ?', [
        item.quantity,
        item.product_id,
      ]);
    }

    await connection.query('DELETE FROM cart_items WHERE cart_id = ?', [cart[0].id]);
    await connection.commit();

    res.status(201).json({
      message: 'Pedido creado exitosamente',
      order_id: order.insertId,
      total,
    });
  } catch (error) {
    // Cualquier fallo (validación o base de datos) deshace todo el pedido.
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

exports.list = async (req, res) => {
  const [orders] = await pool.query(
    `SELECT o.*,
       (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) AS items_count
     FROM orders o
     WHERE o.user_id = ?
     ORDER BY o.created_at DESC`,
    [req.user.id]
  );
  res.json(orders);
};

exports.getById = async (req, res) => {
  const [orders] = await pool.query('SELECT * FROM orders WHERE id = ? AND user_id = ?', [
    req.params.id,
    req.user.id,
  ]);
  if (orders.length === 0) {
    throw new HttpError(404, 'Pedido no encontrado');
  }

  const [items] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [req.params.id]);
  res.json({ ...orders[0], items });
};
