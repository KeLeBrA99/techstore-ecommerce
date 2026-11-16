const pool = require('../config/db');
const HttpError = require('../utils/HttpError');

const SORT_OPTIONS = {
  'price-asc': 'price ASC',
  'price-desc': 'price DESC',
  rating: 'rating DESC',
};

exports.list = async (req, res) => {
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
  // El orden sale de una lista fija: nunca se concatena texto del usuario en el SQL.
  query += ` ORDER BY ${SORT_OPTIONS[sort] || 'is_featured DESC, created_at DESC'}`;

  const [products] = await pool.query(query, params);
  res.json(products);
};

exports.listBrands = async (req, res) => {
  const [brands] = await pool.query('SELECT DISTINCT brand FROM products ORDER BY brand');
  res.json(brands.map((b) => b.brand));
};

exports.getById = async (req, res) => {
  const [products] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (products.length === 0) {
    throw new HttpError(404, 'Producto no encontrado');
  }
  res.json(products[0]);
};
