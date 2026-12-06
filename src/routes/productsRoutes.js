const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const productsController = require('../controllers/productsController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateProductMiddleware = require('../middlewares/validateProductMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../public/assets/img'));
    },
    filename: (req, file, cb) => {
        const uniqueName = 'prod-' + Date.now() + path.extname(file.originalname);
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

router.get('/', productsController.list);
router.get('/create', authMiddleware, adminMiddleware, productsController.create);
router.get('/cart', productsController.cart);
router.get('/:id', productsController.detail);
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), validateProductMiddleware, productsController.store);
router.get('/:id/edit', authMiddleware, adminMiddleware, productsController.edit);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('image'), validateProductMiddleware, productsController.update);
router.delete('/:id', authMiddleware, adminMiddleware, productsController.destroy);


module.exports = router;
