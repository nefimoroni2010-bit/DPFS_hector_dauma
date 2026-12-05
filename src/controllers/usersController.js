const bcrypt = require('bcryptjs');
const db = require('../database/models');

const usersController = {
    register: (req, res) => {
        res.render('users/register');
    },

    processRegister: async (req, res) => {
        try {
            if (req.body.password !== req.body.confirmPassword) {
                return res.render('users/register', {
                    error: 'Las contraseñas no coinciden. Verificá ambos campos.'
                });
            }

            const emailExists = await db.User.findOne({
                where: { email: req.body.email }
            });

            if (emailExists) {
                return res.render('users/register', {
                    error: 'Este correo electrónico ya está registrado.'
                });
            }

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
                error: 'Credenciales inválidas: email o contraseña incorrectos.'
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

    // Formulario de edición de usuario
    edit: (req, res) => {
        res.render('users/userEdit', {
            user: req.session.userLogged
        });
    },

    // Actualizar datos del usuario en MySQL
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

