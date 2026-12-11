const db = require('../database/models');
const { Op } = require('sequelize');
const { validationResult } = require('express-validator');

const productsController = {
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

    create: async (req, res) => {
        try {
            const categories = await db.ProductCategory.findAll();
            res.render('products/productCreate', { categories });
        } catch (error) {
            console.error(error);
            res.redirect('/products');
        }
    },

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

    store: async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const categories = await db.ProductCategory.findAll();
            return res.render('products/productCreate', {
                categories,
                errors: errors.mapped(),
                oldData: req.body
            });
        }

        try {
                const categories = await db.ProductCategory.findAll();
                const product = await db.Product.create({
                name: req.body.name,
                description: req.body.description,
                image: req.file ? req.file.filename : 'consolas2.jpg',
                colors: req.body.colors,
                price: Math.round(Number(String(req.body.price).replace(',', '.'))) || 0,
                stock: Number(req.body.stock) || 0,
                category_id: req.body.category_id || 1
            });

            res.redirect('/products');
        } catch (error) {
            console.error(error);
            res.send('Error al crear el producto');
        }
    },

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

    update: async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const product = await db.Product.findByPk(req.params.id);
            const categories = await db.ProductCategory.findAll();
            return res.render('products/productEdit', {
                product: { ...product.get({ plain: true }), ...req.body },
                categories,
                errors: errors.mapped()
            });
        }

        try {
            const product = await db.Product.findByPk(req.params.id);
            if (product) {
                await db.Product.update({
                    name: req.body.name,
                    description: req.body.description,
                    image: req.file ? req.file.filename : product.image,
                    colors: req.body.colors,
                    price: Math.round(Number(String(req.body.price).replace(',', '.'))) || 0,
                    stock: Number(req.body.stock) || 0,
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

    cart: (req, res) => {
        res.render('products/productCart');
    }
};

module.exports = productsController;

