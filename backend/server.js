// Punto de entrada: solo arranca el servidor. La app vive en src/app.js
// para poder importarla en las pruebas sin abrir un puerto.
const app = require('./src/app');
const { PORT, DB } = require('./src/config/env');

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Base de datos: ${DB.database}`);
});
