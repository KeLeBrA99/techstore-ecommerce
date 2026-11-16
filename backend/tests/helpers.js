const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../src/config/env');

const tokenFor = (user = {}) =>
  jwt.sign({ id: 1, email: 'cliente@test.com', role: 'customer', ...user }, JWT_SECRET);

const auth = (user) => ({ Authorization: `Bearer ${tokenFor(user)}` });

// Conexión falsa para las rutas que usan transacciones.
const fakeConnection = () => ({
  beginTransaction: jest.fn(),
  query: jest.fn(),
  commit: jest.fn(),
  rollback: jest.fn(),
  release: jest.fn(),
});

module.exports = { tokenFor, auth, fakeConnection };
