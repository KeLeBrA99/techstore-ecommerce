const { Router } = require('express');
const { body, param } = require('express-validator');
const controller = require('../controllers/admin.controller');
const { authenticateToken, isAdmin } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const router = Router();
router.use(authenticateToken, isAdmin);

const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const idRule = () => param('id').isInt({ min: 1 }).withMessage('Id inválido');

const isJsonText = (value) => {
  if (typeof value !== 'string' || value === '') return true;
  JSON.parse(value);
  return true;
};

// Reglas compartidas por crear y actualizar; en actualizar todas son opcionales.
const productRules = (optional) => {
  const maybe = (chain) => (optional ? chain.optional() : chain);
  return [
    maybe(body('name', 'Faltan campos requeridos')).isString().trim().notEmpty(),
    maybe(body('brand', 'Faltan campos requeridos')).isString().trim().notEmpty(),
    maybe(body('price', 'El precio debe ser mayor a 0')).isFloat({ gt: 0 }),
    maybe(body('stock', 'El stock no puede ser negativo')).isInt({ min: 0 }),
    body('specs', 'specs debe ser JSON válido').optional({ values: 'null' }).custom(isJsonText),
  ];
};

router.post('/products', productRules(false), validate, controller.createProduct);
router.put('/products/:id', [idRule(), ...productRules(true)], validate, controller.updateProduct);
router.delete('/products/:id', [idRule()], validate, controller.deleteProduct);

router.get('/orders', controller.listOrders);
router.put(
  '/orders/:id/status',
  [idRule(), body('status').isIn(ORDER_STATUSES).withMessage('Estado inválido')],
  validate,
  controller.updateOrderStatus
);

router.get('/stats', controller.getStats);

module.exports = router;
