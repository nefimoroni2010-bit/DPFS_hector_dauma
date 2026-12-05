const path = require('path');
const { body } = require('express-validator');
const db = require('../database/models');

const validateRegisterMiddleware = [
    body('nombre')
        .notEmpty().withMessage('El nombre es obligatorio').bail()
        .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
    body('apellido')
        .notEmpty().withMessage('El apellido es obligatorio').bail()
        .isLength({ min: 2 }).withMessage('El apellido debe tener al menos 2 caracteres'),
    body('email')
        .notEmpty().withMessage('El correo electrónico es obligatorio').bail()
        .isEmail().withMessage('Debés ingresar un formato de correo válido').bail()
        .custom(async (value) => {
            const userExists = await db.User.findOne({ where: { email: value } });
            if (userExists) {
                throw new Error('Este correo electrónico ya está registrado');
            }
            return true;
        }),
    body('password')
        .notEmpty().withMessage('La contraseña es obligatoria').bail()
        .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres'),
    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Las contraseñas no coinciden');
            }
            return true;
        }),

            body('avatar').custom((value, { req }) => {
        if (req.fileValidationError) {
            throw new Error('La imagen debe ser JPG, JPEG, PNG o GIF');
        }
        return true;
    })
];



module.exports = validateRegisterMiddleware;
