const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersFilePath = path.join(__dirname, '../data/users.json');

function getUsers() {
    return JSON.parse(fs.readFileSync(usersFilePath, 'utf-8'));
}
 

function saveUsers(users) {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

const usersController = {
    // Mostrar formulario de registro
    register: (req, res) => {
        res.render('users/register');
    },

    // Procesar registro y guardar en users.json
    processRegister: (req, res) => {
        const users = getUsers();
       if (req.body.password !== req.body.confirmPassword) {
            return res.render('users/register', {
                error: 'Las contraseñas no coinciden. Verificá ambos campos.'
            });
        }

        const emailExists = users.find(u => u.email === req.body.email);

        if (emailExists) {
            return res.render('users/register', {
                error: 'Este correo electrónico ya está registrado.'
            });
        }

        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

        const newUser = {
            id: newId,
            firstName: req.body.nombre,
            lastName: req.body.apellido,
            email: req.body.email,
            password: bcrypt.hashSync(req.body.password, 10),
            category: 'user',
            image: req.file ? req.file.filename : 'default-avatar.jpeg'
        };

        users.push(newUser);
        saveUsers(users);

        res.redirect('/users/login');
    },

    // Mostrar formulario de login
    login: (req, res) => {
        res.render('users/login');
    },

    // Procesar login, iniciar sesión y guardar cookie si marcó "Recordarme"
    processLogin: (req, res) => {
        const users = getUsers();
        const userToLogin = users.find(u => u.email === req.body.email);

        if (userToLogin && bcrypt.compareSync(req.body.password, userToLogin.password)) {
            const userSessionData = { ...userToLogin };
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
    },

    // Mostrar vista de perfil
    profile: (req, res) => {
        res.render('users/profile', {
            user: req.session.userLogged
        });
    },

    // Cerrar sesión (logout)
    logout: (req, res) => {
        res.clearCookie('userEmail');
        req.session.destroy();
        res.redirect('/');
    }
};

module.exports = usersController;
