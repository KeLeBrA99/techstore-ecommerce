const { Router } = require('express');
const { body, param } = require('express-validator');
const controller = require('../controllers/orders.controller');
const { authenticateToken } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const router = Router();
router.use(authenticateToken);

router.post(
  '/',
  [
    body(['shipping_address', 'shipping_phone'], 'Dirección y teléfono son requeridos')
      .isString()
      .trim()
      .notEmpty(),
  ],
  validate,
  controller.create
);

router.get('/', controller.list);

router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('Id de pedido inválido')],
  validate,
  controller.getById
);

module.exports = router;
