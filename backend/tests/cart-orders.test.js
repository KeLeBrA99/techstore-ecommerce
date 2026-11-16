jest.mock('../src/config/db', () => ({ query: jest.fn(), getConnection: jest.fn() }));

const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/db');
const { auth, fakeConnection } = require('./helpers');

const user = auth({ id: 5 });

beforeEach(() => {
  pool.query.mockReset();
  pool.getConnection.mockReset();
});

describe('carrito', () => {
  test('calcula el total con los precios guardados en el carrito', async () => {
    pool.query
      .mockResolvedValueOnce([[{ id: 2 }]])
      .mockResolvedValueOnce([
        [
          { id: 1, price: '100.50', quantity: 2 },
          { id: 2, price: '20.00', quantity: 1 },
        ],
      ]);

    const res = await request(app).get('/api/cart').set(user);

    expect(res.status).toBe(200);
    expect(res.body.total).toBe(221);
    expect(pool.query.mock.calls[0][1]).toEqual([5]);
  });

  test('no deja superar el stock sumando lo que ya está en el carrito', async () => {
    pool.query
      .mockResolvedValueOnce([[{ id: 1, price: '10.00', stock: 3 }]]) // producto
      .mockResolvedValueOnce([[{ id: 2 }]]) // carrito
      .mockResolvedValueOnce([[{ quantity: 2 }]]); // ya hay 2 en el carrito

    const res = await request(app).post('/api/cart').set(user).send({ product_id: 1, quantity: 2 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Stock insuficiente');
    expect(pool.query).toHaveBeenCalledTimes(3); // no llegó a escribir
  });

  test('agrega un producto nuevo con el precio actual', async () => {
    pool.query
      .mockResolvedValueOnce([[{ id: 1, price: '10.00', stock: 3 }]])
      .mockResolvedValueOnce([[{ id: 2 }]])
      .mockResolvedValueOnce([[]])
      .mockResolvedValueOnce([{ insertId: 1 }]);

    const res = await request(app).post('/api/cart').set(user).send({ product_id: 1 });

    expect(res.status).toBe(200);
    expect(pool.query.mock.calls[3][1]).toEqual([2, 1, 1, '10.00']);
  });

  test('rechaza cantidades menores a 1', async () => {
    const res = await request(app).put('/api/cart/1').set(user).send({ quantity: 0 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('La cantidad debe ser mayor a 0');
  });

  test('no deja editar un item del carrito de otra persona', async () => {
    pool.query.mockResolvedValueOnce([[{ id: 2 }]]).mockResolvedValueOnce([[]]);

    const res = await request(app).put('/api/cart/77').set(user).send({ quantity: 1 });

    expect(res.status).toBe(404);
    expect(pool.query.mock.calls[1][1]).toEqual(['77', 2]); // filtra por el carrito del usuario
  });
});

describe('POST /api/orders', () => {
  const body = { shipping_address: 'Calle 1 # 2-3', shipping_phone: '3000000000' };

  test('valida la dirección antes de abrir una transacción', async () => {
    const res = await request(app).post('/api/orders').set(user).send({ shipping_phone: '300' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Dirección y teléfono son requeridos');
    expect(pool.getConnection).not.toHaveBeenCalled();
  });

  test('crea el pedido, descuenta stock, vacía el carrito y confirma', async () => {
    const conn = fakeConnection();
    pool.getConnection.mockResolvedValue(conn);
    conn.query
      .mockResolvedValueOnce([[{ id: 2 }]]) // carrito
      .mockResolvedValueOnce([
        [{ product_id: 8, quantity: 2, price: '50.00', name: 'Pixel', image_url: 'x', stock: 5 }],
      ])
      .mockResolvedValueOnce([{ insertId: 30 }]) // INSERT orders
      .mockResolvedValue([{}]);

    const res = await request(app).post('/api/orders').set(user).send(body);

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ order_id: 30, total: 100 });

    const sql = conn.query.mock.calls.map((call) => call[0]);
    expect(sql[1]).toMatch(/FOR UPDATE/);
    expect(conn.query.mock.calls[4]).toEqual([
      'UPDATE products SET stock = stock - ? WHERE id = ?',
      [2, 8],
    ]);
    expect(sql[5]).toMatch(/DELETE FROM cart_items/);
    expect(conn.commit).toHaveBeenCalledTimes(1);
    expect(conn.rollback).not.toHaveBeenCalled();
    expect(conn.release).toHaveBeenCalledTimes(1);
  });

  test('si falta stock deshace todo y no crea el pedido', async () => {
    const conn = fakeConnection();
    pool.getConnection.mockResolvedValue(conn);
    conn.query
      .mockResolvedValueOnce([[{ id: 2 }]])
      .mockResolvedValueOnce([[{ product_id: 8, quantity: 6, price: '50.00', name: 'Pixel', stock: 5 }]]);

    const res = await request(app).post('/api/orders').set(user).send(body);

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Stock insuficiente para Pixel');
    expect(conn.query).toHaveBeenCalledTimes(2);
    expect(conn.commit).not.toHaveBeenCalled();
    expect(conn.rollback).toHaveBeenCalledTimes(1);
    expect(conn.release).toHaveBeenCalledTimes(1);
  });

  test('con el carrito vacío responde 400 y libera la conexión', async () => {
    const conn = fakeConnection();
    pool.getConnection.mockResolvedValue(conn);
    conn.query.mockResolvedValueOnce([[{ id: 2 }]]).mockResolvedValueOnce([[]]);

    const res = await request(app).post('/api/orders').set(user).send(body);

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('El carrito está vacío');
    expect(conn.rollback).toHaveBeenCalledTimes(1);
    expect(conn.release).toHaveBeenCalledTimes(1);
  });

  test('un error de base de datos a mitad del pedido también se deshace', async () => {
    const conn = fakeConnection();
    pool.getConnection.mockResolvedValue(conn);
    conn.query
      .mockResolvedValueOnce([[{ id: 2 }]])
      .mockResolvedValueOnce([[{ product_id: 8, quantity: 1, price: '50.00', name: 'Pixel', stock: 5 }]])
      .mockRejectedValueOnce(new Error('conexión perdida'));
    const silence = jest.spyOn(console, 'error').mockImplementation(() => {});

    const res = await request(app).post('/api/orders').set(user).send(body);

    expect(res.status).toBe(500);
    expect(res.body.error).toBe('Error interno del servidor');
    expect(conn.rollback).toHaveBeenCalledTimes(1);
    expect(conn.release).toHaveBeenCalledTimes(1);
    silence.mockRestore();
  });
});
