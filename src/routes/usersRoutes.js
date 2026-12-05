const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');

const usersController = require('../controllers/usersController');
const guestMiddleware = require('../middlewares/guestMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');

// Configuración de Multer para avatares de usuarios
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../public/assets/img/users'));
    },
    filename: (req, file, cb) => {
        const uniqueName = 'user-' + Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});
const upload = multer({ storage });

// Rutas solo para huéspedes (si ya estás logueado, redirigen al perfil)
router.get('/register', guestMiddleware, usersController.register);
router.post('/register', upload.single('avatar'), usersController.processRegister);

router.get('/login', guestMiddleware, usersController.login);
router.post('/login', usersController.processLogin);

// Rutas solo para usuarios logueados (si no estás logueado, redirigen al login)
router.get('/profile', authMiddleware, usersController.profile);
router.get('/edit', authMiddleware, usersController.edit);
router.put('/edit', authMiddleware, upload.single('avatar'), usersController.update);
router.get('/logout', usersController.logout);

module.exports = router;
