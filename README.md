# 🛒 TechStore — E-commerce full stack

Tienda en línea de tecnología con catálogo, carrito, pedidos y panel de administración.
Frontend en **React**, API REST en **Node.js + Express** y base de datos **MySQL**.

![Pruebas del backend](https://github.com/KeLeBrA99/techstore-ecommerce/actions/workflows/backend-tests.yml/badge.svg)

## Funcionalidades

- **Catálogo** con búsqueda, filtros por marca y precio, y ordenamiento.
- **Cuentas de usuario**: registro e inicio de sesión con JWT y contraseñas cifradas con bcrypt.
- **Carrito** persistente por usuario, con validación de stock.
- **Pedidos**: checkout, historial y detalle de cada pedido.
- **Favoritos** por usuario.
- **Panel de administración**: gestión de productos, estados de pedidos y estadísticas.

## Stack

| Área | Tecnologías |
| :--- | :--- |
| Frontend | React 19, React Router 7, Axios, Context API |
| Backend | Node.js, Express 5, express-validator, JWT, bcrypt |
| Base de datos | MySQL 8 |
| Pruebas | Jest, Supertest |
| Infraestructura | Docker Compose, GitHub Actions |

## Arquitectura del backend

```
backend/
├── server.js              # Punto de entrada: solo arranca el servidor
├── src/
│   ├── app.js             # Configura Express y monta las rutas
│   ├── config/            # Variables de entorno y conexión a MySQL
│   ├── middlewares/       # Autenticación, validación y manejo de errores
│   ├── routes/            # Rutas y reglas de validación de cada módulo
│   ├── controllers/       # Lógica de cada endpoint
│   └── utils/
├── database/
│   ├── schema.sql         # Tablas y productos de ejemplo
│   └── seed.js            # Usuarios de demostración
└── tests/                 # Pruebas de la API
```

Decisiones de diseño:

- **Los pedidos son una transacción.** Crear el pedido, descontar el stock y vaciar el carrito
  ocurren juntos o no ocurren. Las filas de producto se bloquean con `SELECT ... FOR UPDATE`,
  así dos compras simultáneas del último artículo no pueden pasar ambas.
- **Validación antes del controlador.** Cada ruta declara sus reglas con express-validator;
  un dato inválido responde 400 sin llegar a la base de datos.
- **Un solo manejador de errores.** Los controladores lanzan `HttpError` y un middleware
  central lo convierte en la respuesta JSON.
- **Consultas parametrizadas** en todo el código; el ordenamiento sale de una lista fija.
- **CORS restringido** a los orígenes de `ALLOWED_ORIGINS`.

## Puesta en marcha

### Opción A: con Docker

Levanta MySQL y la API, con productos y usuarios de demostración:

```bash
docker compose up --build
```

Luego, en otra terminal, el frontend:

```bash
cd frontend
npm install
npm start
```

### Opción B: manual

Requisitos: Node.js 20 o superior y MySQL 8.

```bash
# 1. Base de datos
mysql -u root -p < backend/database/schema.sql

# 2. Backend
cd backend
npm install
cp .env.example .env      # completar DB_PASSWORD y JWT_SECRET
npm run seed              # crea los usuarios de demostración
npm run dev               # http://localhost:5000

# 3. Frontend (en otra terminal)
cd frontend
npm install
npm start                 # http://localhost:3000
```

### Usuarios de demostración

| Rol | Email | Contraseña |
| :--- | :--- | :--- |
| Administrador | admin@techstore.com | admin123 |
| Cliente | test@techstore.com | test123 |

Son solo para probar el proyecto en local.

## Pruebas

```bash
cd backend
npm test
```

Las pruebas cubren autenticación, permisos de administrador, catálogo, carrito y el flujo
de pedidos (incluido el rollback cuando falta stock o falla la base de datos). Usan una
base de datos simulada, así que no necesitan MySQL.

## API

Todas las rutas empiezan por `/api`. 🔒 requiere token; 👑 requiere rol de administrador.

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| POST | `/auth/register` | Crear cuenta |
| POST | `/auth/login` | Iniciar sesión |
| GET / PUT | `/auth/profile` 🔒 | Ver o actualizar el perfil |
| GET | `/products` | Listar productos (`brand`, `minPrice`, `maxPrice`, `search`, `sort`) |
| GET | `/products/brands/list` | Marcas disponibles |
| GET | `/products/:id` | Detalle de un producto |
| GET / POST / DELETE | `/cart` 🔒 | Ver el carrito, agregar un producto o vaciarlo |
| PUT / DELETE | `/cart/:itemId` 🔒 | Cambiar la cantidad o quitar un producto |
| GET / POST | `/orders` 🔒 | Historial de pedidos o crear uno desde el carrito |
| GET | `/orders/:id` 🔒 | Detalle de un pedido |
| GET / POST | `/favorites` 🔒 | Listar o agregar favoritos |
| DELETE | `/favorites/:productId` 🔒 | Quitar un favorito |
| POST | `/admin/products` 👑 | Crear producto |
| PUT / DELETE | `/admin/products/:id` 👑 | Editar o eliminar producto |
| GET | `/admin/orders` 👑 | Todos los pedidos |
| PUT | `/admin/orders/:id/status` 👑 | Cambiar el estado de un pedido |
| GET | `/admin/stats` 👑 | Estadísticas de la tienda |

## Autor

**Jose Armando Salamanca Amorocho** — estudiante de Ingeniería de Software

- GitHub: [@KeLeBrA99](https://github.com/KeLeBrA99)
- Instagram: [@salamancin](https://instagram.com/salamancin)
