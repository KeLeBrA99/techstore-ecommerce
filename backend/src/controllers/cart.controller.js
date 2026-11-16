const pool = require('../config/db');
const HttpError = require('../utils/HttpError');

// Devuelve el id del carrito del usuario; lo crea si aún no existe.
const getOrCreateCartId = async (userId) => {
  const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [userId]);
  if (cart.length > 0) return cart[0].id;

  const [created] = await pool.query('INSERT INTO carts (user_id) VALUES (?)', [userId]);
  return created.insertId;
};

exports.getCart = async (req, res) => {
  const cartId = await getOrCreateCartId(req.user.id);

  const [items] = await pool.query(
    `SELECT ci.*, p.name, p.image_url, p.stock, p.brand
     FROM cart_items ci
     JOIN products p ON ci.product_id = p.id
     WHERE ci.cart_id = ?`,
    [cartId]
  );
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json({ items, total });
};

exports.addItem = async (req, res) => {
  const { product_id, quantity = 1 } = req.body;

  const [products] = await pool.query('SELECT id, price, stock FROM products WHERE id = ?', [
    product_id,
  ]);
  if (products.length === 0) {
    throw new HttpError(404, 'Producto no encontrado');
  }
  const product = products[0];

  const cartId = await getOrCreateCartId(req.user.id);
  const [existing] = await pool.query(
    'SELECT quantity FROM cart_items WHERE cart_id = ? AND product_id = ?',
    [cartId, product_id]
  );

  // El stock se compara contra lo que ya hay en el carrito más lo que se agrega.
  const alreadyInCart = existing.length > 0 ? existing[0].quantity : 0;
  if (product.stock < alreadyInCart + quantity) {
    throw new HttpError(400, 'Stock insuficiente');
  }

  if (existing.length > 0) {
    await pool.query(
      'UPDATE cart_items SET quantity = quantity + ? WHERE cart_id = ? AND product_id = ?',
      [quantity, cartId, product_id]
    );
  } else {
    await pool.query(
      'INSERT INTO cart_items (cart_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      [cartId, product_id, quantity, product.price]
    );
  }

  res.json({ message: 'Producto agregado al carrito' });
};

exports.updateItem = async (req, res) => {
  const { quantity } = req.body;
  const cartId = await getOrCreateCartId(req.user.id);

  const [items] = await pool.query(
    `SELECT ci.id, p.stock
     FROM cart_items ci
     JOIN products p ON ci.product_id = p.id
     WHERE ci.id = ? AND ci.cart_id = ?`,
    [req.params.itemId, cartId]
  );
  if (items.length === 0) {
    throw new HttpError(404, 'Producto no encontrado en el carrito');
  }
  if (items[0].stock < quantity) {
    throw new HttpError(400, 'Stock insuficiente');
  }

  await pool.query('UPDATE cart_items SET quantity = ? WHERE id = ? AND cart_id = ?', [
    quantity,
    req.params.itemId,
    cartId,
  ]);
  res.json({ message: 'Cantidad actualizada' });
};

exports.removeItem = async (req, res) => {
  const cartId = await getOrCreateCartId(req.user.id);
  await pool.query('DELETE FROM cart_items WHERE id = ? AND cart_id = ?', [
    req.params.itemId,
    cartId,
  ]);
  res.json({ message: 'Producto eliminado del carrito' });
};

exports.clear = async (req, res) => {
  const cartId = await getOrCreateCartId(req.user.id);
  await pool.query('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);
  res.json({ message: 'Carrito vaciado' });
};
