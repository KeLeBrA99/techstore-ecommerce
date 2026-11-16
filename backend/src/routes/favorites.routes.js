const { Router } = require('express');
const { body, param } = require('express-validator');
const controller = require('../controllers/favorites.controller');
const { authenticateToken } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const router = Router();
router.use(authenticateToken);

router.get('/', controller.list);

router.post(
  '/',
  [body('product_id').isInt({ min: 1 }).withMessage('product_id es requerido').toInt()],
  validate,
  controller.add
);

router.delete(
  '/:productId',
  [param('productId').isInt({ min: 1 }).withMessage('Id de producto inválido')],
  validate,
  controller.remove
);

module.exports = router;
