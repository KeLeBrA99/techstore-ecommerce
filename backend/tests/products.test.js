jest.mock('../src/config/db', () => ({ query: jest.fn(), getConnection: jest.fn() }));

const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/db');
const { auth } = require('./helpers');

beforeEach(() => pool.query.mockReset());

describe('GET /api/products', () => {
  test('aplica los filtros como parámetros y el orden pedido', async () => {
    pool.query.mockResolvedValueOnce([[{ id: 1, name: 'Pixel 8 Pro' }]]);

    const res = await request(app)
      .get('/api/products')
      .query({ brand: 'Google', minPrice: 100, search: 'pixel', sort: 'price-asc' });

    expect(res.status).toBe(200);
    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toMatch(/brand = \?/);
    expect(sql).toMatch(/ORDER BY price ASC$/);
    expect(params).toEqual(['Google', '100', '%pixel%', '%pixel%']);
  });

  test('ignora un valor de orden desconocido en lugar de meterlo en el SQL', async () => {
    pool.query.mockResolvedValueOnce([[]]);

    await request(app).get('/api/products').query({ sort: 'price; DROP TABLE users' });

    expect(pool.query.mock.calls[0][0]).toMatch(/ORDER BY is_featured DESC, created_at DESC$/);
  });

  test('rechaza un precio que no es número', async () => {
    const res = await request(app).get('/api/products').query({ minPrice: 'abc' });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/products/brands/list', () => {
  // Regresión: la ruta estaba declarada después de /:id y nunca se alcanzaba.
  test('devuelve la lista de marcas y no se confunde con /:id', async () => {
    pool.query.mockResolvedValueOnce([[{ brand: 'Apple' }, { brand: 'Samsung' }]]);

    const res = await request(app).get('/api/products/brands/list');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(['Apple', 'Samsung']);
    expect(pool.query.mock.calls[0][0]).toMatch(/SELECT DISTINCT brand/);
  });
});

describe('GET /api/products/:id', () => {
  test('responde 404 si el producto no existe', async () => {
    pool.query.mockResolvedValueOnce([[]]);
    const res = await request(app).get('/api/products/999');
    expect(res.status).toBe(404);
  });

  test('responde 400 si el id no es numérico', async () => {
    const res = await request(app).get('/api/products/abc');
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });
});

describe('administración de productos', () => {
  const admin = auth({ role: 'admin' });

  test('no crea un producto con precio negativo', async () => {
    const res = await request(app)
      .post('/api/admin/products')
      .set(admin)
      .send({ name: 'X', brand: 'Y', price: -5, stock: 1 });

    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  test('crea un producto guardando specs como JSON', async () => {
    pool.query.mockResolvedValueOnce([{ insertId: 11 }]);

    const res = await request(app)
      .post('/api/admin/products')
      .set(admin)
      .send({ name: 'X', brand: 'Y', price: 10, stock: 0, specs: { color: 'negro' } });

    expect(res.status).toBe(201);
    expect(res.body.product_id).toBe(11);
    expect(pool.query.mock.calls[0][1][7]).toBe('{"color":"negro"}');
  });

  test('al actualizar solo toca los campos enviados', async () => {
    pool.query.mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await request(app).put('/api/admin/products/3').set(admin).send({ stock: 20 });

    expect(res.status).toBe(200);
    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toBe('UPDATE products SET stock = ? WHERE id = ?');
    expect(params).toEqual([20, '3']);
  });

  test('responde 404 al actualizar un producto inexistente', async () => {
    pool.query.mockResolvedValueOnce([{ affectedRows: 0 }]);
    const res = await request(app).put('/api/admin/products/999').set(admin).send({ stock: 1 });
    expect(res.status).toBe(404);
  });

  test('responde 409 al eliminar un producto que ya tiene pedidos', async () => {
    pool.query.mockRejectedValueOnce(Object.assign(new Error('fk'), { code: 'ER_ROW_IS_REFERENCED_2' }));
    const res = await request(app).delete('/api/admin/products/3').set(admin);
    expect(res.status).toBe(409);
  });

  test('rechaza un estado de pedido que no existe', async () => {
    const res = await request(app)
      .put('/api/admin/orders/1/status')
      .set(admin)
      .send({ status: 'regalado' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Estado inválido');
  });
});
