const { body } = require('express-validator');

const validateLoginMiddleware = [
    body('email')
        .notEmpty().withMessage('El correo electrónico es obligatorio').bail()
        .isEmail().withMessage('Debés ingresar un formato de correo válido'),
    body('password')
        .notEmpty().withMessage('La contraseña es obligatoria')
];

module.exports = validateLoginMiddleware;
