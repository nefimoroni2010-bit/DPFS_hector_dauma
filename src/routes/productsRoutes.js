const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const productsController = require('../controllers/productsController');
const authMiddleware = require('../middlewares/authMiddleware');


// Configuración de Multer para subir imágenes de productos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../public/assets/img'));
    },
    filename: (req, file, cb) => {
        const uniqueName = 'prod-' + Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});
const upload = multer({ storage });

// Rutas del CRUD de productos (7 rutas)
router.get('/', productsController.list);                                       // 1. Listado
router.get('/create',authMiddleware, productsController.create);                               // 2. Formulario crear
router.get('/cart',productsController.cart);                                   // Carrito
router.get('/:id', productsController.detail);                                  // 3. Detalle por ID
router.post('/', upload.single('image'),authMiddleware, productsController.store);             // 4. Acción crear
router.get('/:id/edit',authMiddleware, productsController.edit);                               // 5. Formulario editar
router.put('/:id', upload.single('image'),authMiddleware, productsController.update);          // 6. Acción editar
router.delete('/:id', authMiddleware, productsController.destroy);                              // 7. Acción borrar

module.exports = router;
