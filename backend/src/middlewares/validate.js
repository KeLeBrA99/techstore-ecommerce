const { validationResult } = require('express-validator');

// Ejecuta después de las reglas de express-validator y responde 400 con el primer error.
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const details = errors.array({ onlyFirstError: true }).map((e) => ({ field: e.path, message: e.msg }));
  res.status(400).json({ error: details[0].message, details });
};

module.exports = validate;
