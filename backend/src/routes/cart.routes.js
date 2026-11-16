const { Router } = require('express');
const { body, param } = require('express-validator');
const controller = require('../controllers/cart.controller');
const { authenticateToken } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const router = Router();
router.use(authenticateToken);

// Función y no constante: las cadenas de express-validator son mutables,
// así que cada ruta necesita la suya.
const quantityRule = () =>
  body('quantity').isInt({ min: 1 }).withMessage('La cantidad debe ser mayor a 0').toInt();
const itemIdRule = () => param('itemId').isInt({ min: 1 }).withMessage('Id de item inválido');

router.get('/', controller.getCart);

router.post(
  '/',
  [
    body('product_id').isInt({ min: 1 }).withMessage('product_id es requerido').toInt(),
    quantityRule().optional(),
  ],
  validate,
  controller.addItem
);

router.put('/:itemId', [itemIdRule(), quantityRule()], validate, controller.updateItem);
router.delete('/:itemId', [itemIdRule()], validate, controller.removeItem);
router.delete('/', controller.clear);

module.exports = router;
