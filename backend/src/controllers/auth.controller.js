const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const HttpError = require('../utils/HttpError');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

const signToken = (user) =>
  jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

exports.register = async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    throw new HttpError(400, 'El email ya está registrado');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)',
    [name, email, hashedPassword, phone || null, address || null, 'customer']
  );
  await pool.query('INSERT INTO carts (user_id) VALUES (?)', [result.insertId]);

  const user = { id: result.insertId, name, email, phone, address, role: 'customer' };
  res.status(201).json({
    message: 'Usuario registrado exitosamente',
    token: signToken(user),
    user,
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  const user = users[0];
  const validPassword = user ? await bcrypt.compare(password, user.password) : false;
  if (!validPassword) {
    throw new HttpError(401, 'Credenciales inválidas');
  }

  res.json({
    message: 'Login exitoso',
    token: signToken(user),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role,
    },
  });
};

exports.getProfile = async (req, res) => {
  const [users] = await pool.query(
    'SELECT id, name, email, phone, address, role, created_at FROM users WHERE id = ?',
    [req.user.id]
  );
  if (users.length === 0) {
    throw new HttpError(404, 'Usuario no encontrado');
  }
  res.json(users[0]);
};

exports.updateProfile = async (req, res) => {
  const { name, phone, address } = req.body;
  await pool.query('UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?', [
    name,
    phone || null,
    address || null,
    req.user.id,
  ]);
  res.json({ message: 'Perfil actualizado exitosamente' });
};
