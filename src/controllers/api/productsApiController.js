const db = require('../../database/models');

const productsApiController = {
    list: async (req, res) => {
        try {
            const products = await db.Product.findAll({
                include: [{ association: 'category' }]
            });
            const categories = await db.ProductCategory.findAll({
                include: [{ association: 'products' }]
            });

            const host = `${req.protocol}://${req.get('host')}`;

            const countByCategory = {};
            categories.forEach(cat => {
                countByCategory[cat.name] = cat.products.length;
            });

            const formattedProducts = products.map(prod => ({
                id: prod.id,
                name: prod.name,
                description: prod.description,
                price: prod.price,
                stock: prod.stock,
                imageUrl: prod.image && prod.image.startsWith('http')
                    ? prod.image
                    : `${host}/assets/img/${prod.image}`,
                categories: prod.category ? [prod.category.name] : [],
                detail: `${host}/api/products/${prod.id}`
            }));

            return res.json({
                count: products.length,
                countByCategory,
                products: formattedProducts
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Error al obtener productos' });
        }
    },

    detail: async (req, res) => {
        try {
            const product = await db.Product.findByPk(req.params.id, {
                include: [{ association: 'category' }]
            });

            if (!product) {
                return res.status(404).json({ error: 'Producto no encontrado' });
            }

            const host = `${req.protocol}://${req.get('host')}`;
            const productPlain = product.get({ plain: true });

            return res.json({
                ...productPlain,
                categories: product.category ? [product.category.name] : [],
                imageUrl: product.image && product.image.startsWith('http')
                    ? product.image
                    : `${host}/assets/img/${product.image}`
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Error al obtener el detalle del producto' });
        }
    }
};

module.exports = productsApiController;


