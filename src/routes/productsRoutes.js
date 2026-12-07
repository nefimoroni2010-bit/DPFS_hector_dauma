const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const productsController = require('../controllers/productsController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateProductMiddleware = require('../middlewares/validateProductMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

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
            folder: 'insert-coin-products',
            allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp']
        }
    });
} else {
    storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, path.join(__dirname, '../../public/assets/img'));
        },
        filename: (req, file, cb) => {
            const uniqueName = 'prod-' + Date.now() + path.extname(file.originalname);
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

// Truco para que productsController siga leyendo req.file.filename con la URL completa de Cloudinary
const setCloudUrl = (req, res, next) => {
    if (req.file && req.file.path && req.file.path.startsWith('http')) {
        req.file.filename = req.file.path;
    }
    next();
};

router.get('/', productsController.list);
router.get('/create', authMiddleware, adminMiddleware, productsController.create);
router.get('/cart', productsController.cart);
router.get('/:id', productsController.detail);
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), setCloudUrl, validateProductMiddleware, productsController.store);
router.get('/:id/edit', authMiddleware, adminMiddleware, productsController.edit);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('image'), setCloudUrl, validateProductMiddleware, productsController.update);
router.delete('/:id', authMiddleware, adminMiddleware, productsController.destroy);

module.exports = router;

