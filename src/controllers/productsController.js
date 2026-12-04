const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, '../data/products.json');

// Función auxiliar para leer los productos actuales del JSON
function getProducts() {
    return JSON.parse(fs.readFileSync(productsFilePath, 'utf-8'));
}

// Función auxiliar para guardar el array actualizado en el JSON
function saveProducts(products) {
    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2));
}

const productsController = {
    // 1. Listado de productos
    list: (req, res) => {
        const products = getProducts();
        res.render('products/products', { products });
    },

    // 2. Formulario de creación
    create: (req, res) => {
        res.render('products/productCreate');
    },

    // 3. Detalle de un producto particular
    detail: (req, res) => {
        const products = getProducts();
        const product = products.find(p => p.id == req.params.id);
        if (!product) {
            return res.redirect('/products');
        }
        res.render('products/productDetail', { product });
    },

    // 4. Acción de creación (POST)
    store: (req, res) => {
        const products = getProducts();
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

        const newProduct = {
            id: newId,
            name: req.body.name,
            description: req.body.description,
            image: req.file ? req.file.filename : 'consolas2.jpg',
            category: req.body.category,
            colors: req.body.colors,
            price: Number(String(req.body.price).replace(/[^0-9]/g, '')) || 0

        };

        products.push(newProduct);
        saveProducts(products);
        res.redirect('/products');
    },

    // 5. Formulario de edición
    edit: (req, res) => {
        const products = getProducts();
        const product = products.find(p => p.id == req.params.id);
        if (!product) {
            return res.redirect('/products');
        }
        res.render('products/productEdit', { product });
    },

    // 6. Acción de edición (PUT)
    update: (req, res) => {
        const products = getProducts();
        const index = products.findIndex(p => p.id == req.params.id);

        if (index !== -1) {
            products[index] = {
                ...products[index],
                name: req.body.name,
                description: req.body.description,
                image: req.file ? req.file.filename : products[index].image,
                category: req.body.category,
                colors: req.body.colors,
                price: Number(String(req.body.price).replace(/[^0-9]/g, '')) || 0

            };
            saveProducts(products);
        }
        res.redirect('/products/' + req.params.id);
    },

    // 7. Acción de borrado (DELETE)
    destroy: (req, res) => {
        const products = getProducts();
        const filteredProducts = products.filter(p => p.id != req.params.id);
        saveProducts(filteredProducts);
        res.redirect('/products');
    },

    // Vista de Carrito
    cart: (req, res) => {
        res.render('products/productCart');
    }
};

module.exports = productsController;
