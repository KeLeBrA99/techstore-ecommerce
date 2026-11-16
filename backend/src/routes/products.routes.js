const { Router } = require('express');
const { param, query } = require('express-validator');
const controller = require('../controllers/products.controller');
const validate = require('../middlewares/validate');

const router = Router();

router.get(
  '/',
  [
    query(['minPrice', 'maxPrice'])
      .optional({ values: 'falsy' })
      .isFloat({ min: 0 })
      .withMessage('El precio debe ser un número positivo'),
  ],
  validate,
  controller.list
);

// Debe ir antes de '/:id': si no, Express interpreta "brands" como un id de producto.
router.get('/brands/list', controller.listBrands);

router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('Id de producto inválido')],
  validate,
  controller.getById
);

module.exports = router;
