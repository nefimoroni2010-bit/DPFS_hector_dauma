const db = require('../database/models');
const { Op } = require('sequelize');

const productsController = {
    // 1. Listado de productos + Buscador (?search=...)
    list: async (req, res) => {
        try {
            const search = req.query.search || '';
            const whereCondition = search
                ? { name: { [Op.like]: `%${search}%` } }
                : {};

            const products = await db.Product.findAll({
                where: whereCondition,
                include: [{ association: 'category' }]
            });

            res.render('products/products', { products, search });
        } catch (error) {
            console.error(error);
            res.send('Error al cargar el catálogo de productos');
        }
    },

    // 2. Formulario de creación
    create: async (req, res) => {
        try {
            const categories = await db.ProductCategory.findAll();
            res.render('products/productCreate', { categories });
        } catch (error) {
            console.error(error);
            res.redirect('/products');
        }
    },

    // 3. Detalle de un producto por ID
    detail: async (req, res) => {
        try {
            const product = await db.Product.findByPk(req.params.id, {
                include: [{ association: 'category' }]
            });
            if (!product) {
                return res.redirect('/products');
            }
            res.render('products/productDetail', { product });
        } catch (error) {
            console.error(error);
            res.redirect('/products');
        }
    },

    // 4. Acción de creación (POST)
    store: async (req, res) => {
        try {
            await db.Product.create({
                name: req.body.name,
                description: req.body.description,
                image: req.file ? req.file.filename : 'consolas2.jpg',
                colors: req.body.colors,
                price: Number(String(req.body.price).replace(/[^0-9]/g, '')) || 0,
                category_id: req.body.category_id || 1
            });
            res.redirect('/products');
        } catch (error) {
            console.error(error);
            res.send('Error al crear el producto');
        }
    },

    // 5. Formulario de edición
    edit: async (req, res) => {
        try {
            const product = await db.Product.findByPk(req.params.id);
            const categories = await db.ProductCategory.findAll();
            if (!product) {
                return res.redirect('/products');
            }
            res.render('products/productEdit', { product, categories });
        } catch (error) {
            console.error(error);
            res.redirect('/products');
        }
    },

    // 6. Acción de edición (PUT)
    update: async (req, res) => {
        try {
            const product = await db.Product.findByPk(req.params.id);
            if (product) {
                await db.Product.update({
                    name: req.body.name,
                    description: req.body.description,
                    image: req.file ? req.file.filename : product.image,
                    colors: req.body.colors,
                    price: Number(String(req.body.price).replace(/[^0-9]/g, '')) || 0,
                    category_id: req.body.category_id || product.category_id
                }, {
                    where: { id: req.params.id }
                });
            }
            res.redirect('/products/' + req.params.id);
        } catch (error) {
            console.error(error);
            res.redirect('/products');
        }
    },

    // 7. Acción de borrado (DELETE)
    destroy: async (req, res) => {
        try {
            await db.Product.destroy({
                where: { id: req.params.id }
            });
            res.redirect('/products');
        } catch (error) {
            console.error(error);
            res.redirect('/products');
        }
    },

    // Vista de Carrito
    cart: (req, res) => {
        res.render('products/productCart');
    }
};

module.exports = productsController;
