const { Router } = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/auth.controller');
const { authenticateToken } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const router = Router();

router.post(
  '/register',
  [
    body(['name', 'email', 'password'])
      .notEmpty()
      .withMessage('Nombre, email y contraseña son requeridos'),
    body('name', 'El nombre no es válido').isString().trim(),
    body('email').isEmail().withMessage('El email no es válido'),
    body('password', 'La contraseña debe tener al menos 6 caracteres')
      .isString()
      .isLength({ min: 6 }),
  ],
  validate,
  controller.register
);

router.post(
  '/login',
  [
    body(['email', 'password']).notEmpty().withMessage('Email y contraseña son requeridos'),
    body('email').isEmail().withMessage('El email no es válido'),
    body('password', 'Email y contraseña son requeridos').isString(),
  ],
  validate,
  controller.login
);

router.get('/profile', authenticateToken, controller.getProfile);

router.put(
  '/profile',
  authenticateToken,
  [body('name', 'El nombre es requerido').isString().trim().notEmpty()],
  validate,
  controller.updateProfile
);

module.exports = router;
