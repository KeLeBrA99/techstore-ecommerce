// Carga y valida las variables de entorno en un solo lugar.
require('dotenv').config({ quiet: true });

const NODE_ENV = process.env.NODE_ENV || 'development';
const DEV_JWT_SECRET = 'solo-para-desarrollo-cambiar-en-produccion';

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  if (NODE_ENV === 'production') {
    throw new Error('JWT_SECRET es obligatorio en producción. Defínelo en las variables de entorno.');
  }
  if (NODE_ENV !== 'test') {
    console.warn('⚠️  JWT_SECRET no está definido: se usa una clave de desarrollo. No usar así en producción.');
  }
  jwtSecret = DEV_JWT_SECRET;
}

module.exports = {
  NODE_ENV,
  PORT: Number(process.env.PORT) || 5000,
  JWT_SECRET: jwtSecret,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  ALLOWED_ORIGINS: (process.env.ALLOWED_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  DB: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'techstore_db',
  },
};
