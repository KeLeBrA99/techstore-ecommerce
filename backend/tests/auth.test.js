jest.mock('../src/config/db', () => ({ query: jest.fn(), getConnection: jest.fn() }));

const request = require('supertest');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = require('../src/app');
const pool = require('../src/config/db');
const { JWT_SECRET } = require('../src/config/env');
const { auth } = require('./helpers');

beforeEach(() => pool.query.mockReset());

describe('POST /api/auth/register', () => {
  test('rechaza el registro sin campos obligatorios', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'a@b.com' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Nombre, email y contraseña son requeridos');
    expect(pool.query).not.toHaveBeenCalled();
  });

  test('rechaza un email con formato inválido', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Ana', email: 'no-es-email', password: 'secreta1' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('El email no es válido');
  });

  test('rechaza un email ya registrado', async () => {
    pool.query.mockResolvedValueOnce([[{ id: 9 }]]);

    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Ana', email: 'ana@test.com', password: 'secreta1' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('El email ya está registrado');
  });

  test('crea el usuario con la contraseña cifrada, su carrito y un token válido', async () => {
    pool.query
      .mockResolvedValueOnce([[]]) // email libre
      .mockResolvedValueOnce([{ insertId: 42 }]) // INSERT users
      .mockResolvedValueOnce([{ insertId: 7 }]); // INSERT carts

    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Ana', email: 'ana@test.com', password: 'secreta1' });

    expect(res.status).toBe(201);
    expect(res.body.user).toMatchObject({ id: 42, email: 'ana@test.com', role: 'customer' });
    expect(jwt.verify(res.body.token, JWT_SECRET)).toMatchObject({ id: 42, role: 'customer' });

    const storedPassword = pool.query.mock.calls[1][1][2];
    expect(storedPassword).not.toBe('secreta1');
    expect(await bcrypt.compare('secreta1', storedPassword)).toBe(true);
    expect(pool.query.mock.calls[2][0]).toMatch(/INSERT INTO carts/);
  });
});

describe('POST /api/auth/login', () => {
  test('rechaza una contraseña incorrecta', async () => {
    const hash = await bcrypt.hash('correcta', 4);
    pool.query.mockResolvedValueOnce([[{ id: 1, email: 'ana@test.com', password: hash }]]);

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ana@test.com', password: 'incorrecta' });

    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Credenciales inválidas');
  });

  test('responde igual cuando el usuario no existe', async () => {
    pool.query.mockResolvedValueOnce([[]]);

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nadie@test.com', password: 'loquesea' });

    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Credenciales inválidas');
  });

  test('devuelve token y usuario sin exponer la contraseña', async () => {
    const hash = await bcrypt.hash('correcta', 4);
    pool.query.mockResolvedValueOnce([
      [{ id: 1, name: 'Ana', email: 'ana@test.com', password: hash, role: 'admin' }],
    ]);

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ana@test.com', password: 'correcta' });

    expect(res.status).toBe(200);
    expect(res.body.user.role).toBe('admin');
    expect(res.body.user.password).toBeUndefined();
    expect(jwt.verify(res.body.token, JWT_SECRET).role).toBe('admin');
  });
});

describe('rutas protegidas', () => {
  test('sin token responde 401', async () => {
    const res = await request(app).get('/api/cart');
    expect(res.status).toBe(401);
  });

  test('con un token firmado con otra clave responde 401', async () => {
    const forged = jwt.sign({ id: 1, role: 'admin' }, 'otra-clave');
    const res = await request(app).get('/api/cart').set('Authorization', `Bearer ${forged}`);
    expect(res.status).toBe(401);
  });

  test('un cliente no puede entrar a las rutas de administrador', async () => {
    const res = await request(app).get('/api/admin/stats').set(auth({ role: 'customer' }));

    expect(res.status).toBe(403);
    expect(pool.query).not.toHaveBeenCalled();
  });

  test('un administrador sí puede', async () => {
    pool.query
      .mockResolvedValueOnce([[{ count: 3 }]])
      .mockResolvedValueOnce([[{ count: 8 }]])
      .mockResolvedValueOnce([[{ count: 5 }]])
      .mockResolvedValueOnce([[{ sum: null }]])
      .mockResolvedValueOnce([[{ count: 1 }]]);

    const res = await request(app).get('/api/admin/stats').set(auth({ role: 'admin' }));

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      total_users: 3,
      total_products: 8,
      total_orders: 5,
      total_revenue: 0,
      low_stock_products: 1,
    });
  });
});
