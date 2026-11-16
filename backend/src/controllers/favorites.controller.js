const pool = require('../config/db');
const HttpError = require('../utils/HttpError');

exports.list = async (req, res) => {
  const [favorites] = await pool.query(
    `SELECT p.*
     FROM favorites f
     JOIN products p ON f.product_id = p.id
     WHERE f.user_id = ?`,
    [req.user.id]
  );
  res.json(favorites);
};

exports.add = async (req, res) => {
  const { product_id } = req.body;

  const [product] = await pool.query('SELECT id FROM products WHERE id = ?', [product_id]);
  if (product.length === 0) {
    throw new HttpError(404, 'Producto no encontrado');
  }

  await pool.query('INSERT IGNORE INTO favorites (user_id, product_id) VALUES (?, ?)', [
    req.user.id,
    product_id,
  ]);
  res.json({ message: 'Producto agregado a favoritos' });
};

exports.remove = async (req, res) => {
  await pool.query('DELETE FROM favorites WHERE user_id = ? AND product_id = ?', [
    req.user.id,
    req.params.productId,
  ]);
  res.json({ message: 'Producto eliminado de favoritos' });
};
