const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const app = express();

// Configurar carpeta de archivos estáticos (CSS, imágenes, videos)
app.use(express.static(path.join(__dirname, '../public')));
app.use('/remixicon', express.static(path.join(__dirname, '../node_modules/remixicon/fonts')));

// Configurar lectura de datos de formularios y métodos PUT / DELETE
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method'));

// Configurar EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Importar rutas
const mainRoutes = require('./routes/mainRoutes');
const productsRoutes = require('./routes/productsRoutes');
const usersRoutes = require('./routes/usersRoutes');

// Usar rutas
app.use('/', mainRoutes);
app.use('/products', productsRoutes);
app.use('/users', usersRoutes);

// Levantar el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor Insert Coin corriendo en http://localhost:${PORT}`);
});
