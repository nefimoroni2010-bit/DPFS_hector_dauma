const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');

const usersController = require('../controllers/usersController');
const guestMiddleware = require('../middlewares/guestMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const validateRegisterMiddleware = require('../middlewares/validateRegisterMiddleware');
const validateLoginMiddleware = require('../middlewares/validateLoginMiddleware');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../public/assets/img/users'));
    },
    filename: (req, file, cb) => {
        const uniqueName = 'user-' + Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const accepted = ['.jpg', '.jpeg', '.png', '.gif'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (accepted.includes(ext)) {
            cb(null, true);
        } else {
            req.fileValidationError = 'Formato inválido';
            cb(null, false);
        }
    }
});

router.get('/register', guestMiddleware, usersController.register);
router.post('/register', upload.single('avatar'), validateRegisterMiddleware, usersController.processRegister);

router.get('/login', guestMiddleware, usersController.login);
router.post('/login', validateLoginMiddleware, usersController.processLogin);

router.get('/profile', authMiddleware, usersController.profile);
router.get('/edit', authMiddleware, usersController.edit);
router.put('/edit', authMiddleware, upload.single('avatar'), usersController.update);
router.get('/logout', usersController.logout);

module.exports = router;
