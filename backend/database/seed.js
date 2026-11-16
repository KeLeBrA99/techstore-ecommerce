// Crea los usuarios de demostración. Se puede ejecutar varias veces sin duplicar.
//   npm run seed
const bcrypt = require('bcrypt');
const pool = require('../src/config/db');

const DEMO_USERS = [
  { name: 'Admin', email: 'admin@techstore.com', password: 'admin123', role: 'admin' },
  {
    name: 'Usuario Test',
    email: 'test@techstore.com',
    password: 'test123',
    role: 'customer',
    phone: '+57 300 123 4567',
    address: 'Calle 123 #45-67, Bogotá',
  },
];

async function seed() {
  for (const user of DEMO_USERS) {
    const hash = await bcrypt.hash(user.password, 10);
    // Si el usuario ya existe se restablecen su contraseña y su rol de demostración.
    await pool.query(
      `INSERT INTO users (name, email, password, phone, address, role)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE password = VALUES(password), role = VALUES(role)`,
      [user.name, user.email, hash, user.phone || null, user.address || null, user.role]
    );
    const [[row]] = await pool.query('SELECT id FROM users WHERE email = ?', [user.email]);
    const [cart] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [row.id]);
    if (cart.length === 0) {
      await pool.query('INSERT INTO carts (user_id) VALUES (?)', [row.id]);
    }
    console.log(`✔ ${user.role}: ${user.email} / ${user.password}`);
  }
}

seed()
  .catch((error) => {
    console.error('Error al crear los usuarios de demostración:', error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
