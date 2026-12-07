const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const usersController = require('../controllers/usersController');
const guestMiddleware = require('../middlewares/guestMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const validateRegisterMiddleware = require('../middlewares/validateRegisterMiddleware');
const validateLoginMiddleware = require('../middlewares/validateLoginMiddleware');

let storage;

if (process.env.CLOUDINARY_CLOUD_NAME) {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

    storage = new CloudinaryStorage({
        cloudinary,
        params: {
            folder: 'insert-coin-users',
            allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp']
        }
    });
} else {
    storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, path.join(__dirname, '../../public/assets/img/users'));
        },
        filename: (req, file, cb) => {
            const uniqueName = 'user-' + Date.now() + path.extname(file.originalname);
            cb(null, uniqueName);
        }
    });
}

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const accepted = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (accepted.includes(ext)) {
            cb(null, true);
        } else {
            req.fileValidationError = 'Formato inválido';
            cb(null, false);
        }
    }
});

const setCloudUrl = (req, res, next) => {
    if (req.file && req.file.path && req.file.path.startsWith('http')) {
        req.file.filename = req.file.path;
    }
    next();
};

router.get('/register', guestMiddleware, usersController.register);
router.post('/register', upload.single('avatar'), setCloudUrl, validateRegisterMiddleware, usersController.processRegister);

router.get('/login', guestMiddleware, usersController.login);
router.post('/login', validateLoginMiddleware, usersController.processLogin);

router.get('/profile', authMiddleware, usersController.profile);
router.get('/edit', authMiddleware, usersController.edit);
router.put('/edit', authMiddleware, upload.single('avatar'), setCloudUrl, usersController.update);
router.get('/logout', usersController.logout);

module.exports = router;
