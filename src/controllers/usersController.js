const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const db = require('../database/models');

const usersController = {
    register: (req, res) => {
        res.render('users/register');
    },

    processRegister: async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('users/register', {
                errors: errors.mapped(),
                oldData: req.body
            });
        }

        try {
            await db.User.create({
                first_name: req.body.nombre,
                last_name: req.body.apellido,
                email: req.body.email,
                password: bcrypt.hashSync(req.body.password, 10),
                image: req.file ? req.file.filename : 'default-avatar.jpeg',
                category_id: 2
            });

            res.redirect('/users/login');
        } catch (error) {
            console.error(error);
            res.render('users/register', { error: 'Error al registrar el usuario en la base de datos.' });
        }
    },

    login: (req, res) => {
        res.render('users/login');
    },

    processLogin: async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('users/login', {
                errors: errors.mapped(),
                oldData: req.body
            });
        }

        try {
            const userToLogin = await db.User.findOne({
                where: { email: req.body.email },
                include: [{ association: 'category' }]
            });

            if (userToLogin && bcrypt.compareSync(req.body.password, userToLogin.password)) {
                const userSessionData = userToLogin.get({ plain: true });
                delete userSessionData.password;

                req.session.userLogged = userSessionData;

                if (req.body.recordarme) {
                    res.cookie('userEmail', userToLogin.email, { maxAge: 1000 * 60 * 60 * 24 * 7 });
                }

                return res.redirect('/users/profile');
            }

            return res.render('users/login', {
                errors: { email: { msg: 'Credenciales inválidas: email o contraseña incorrectos' } },
                oldData: req.body
            });
        } catch (error) {
            console.error(error);
            res.render('users/login', { error: 'Error al conectar con la base de datos.' });
        }
    },

    profile: (req, res) => {
        res.render('users/profile', {
            user: req.session.userLogged
        });
    },

    edit: (req, res) => {
        res.render('users/userEdit', {
            user: req.session.userLogged
        });
    },

    update: async (req, res) => {
        try {
            const currentUser = req.session.userLogged;
            const updatedData = {
                first_name: req.body.nombre,
                last_name: req.body.apellido,
                image: req.file ? req.file.filename : currentUser.image
            };

            await db.User.update(updatedData, {
                where: { id: currentUser.id }
            });

            const refreshedUser = await db.User.findByPk(currentUser.id, {
                include: [{ association: 'category' }]
            });
            const plainUser = refreshedUser.get({ plain: true });
            delete plainUser.password;
            req.session.userLogged = plainUser;

            res.redirect('/users/profile');
        } catch (error) {
            console.error(error);
            res.redirect('/users/profile');
        }
    },

    logout: (req, res) => {
        res.clearCookie('userEmail');
        req.session.destroy();
        res.redirect('/');
    }
};

module.exports = usersController;


