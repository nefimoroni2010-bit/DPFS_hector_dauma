const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const session = require('express-session');
const cookies = require('cookie-parser');
const userLoggedMiddleware = require('./middlewares/userLoggedMiddleware');
const cors = require('cors');
const usersApiRoutes = require('./routes/api/usersApiRoutes');
const productsApiRoutes = require('./routes/api/productsApiRoutes');

const app = express();

// Archivos estáticos
app.use(express.static(path.join(__dirname, '../public')));
app.use('/remixicon', express.static(path.join(__dirname, '../node_modules/remixicon/fonts')));

// Lectura de formularios y PUT / DELETE
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(cors());

// Sesiones y Cookies
app.use(session({
    secret: 'InsertCoinSanIsidroSecret2026',
    resave: false,
    saveUninitialized: false
}));
app.use(cookies());

// Middleware global de usuario logueado
app.use(userLoggedMiddleware);

// Motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rutas
const mainRoutes = require('./routes/mainRoutes');
const productsRoutes = require('./routes/productsRoutes');
const usersRoutes = require('./routes/usersRoutes');

app.use('/', mainRoutes);
app.use('/products', productsRoutes);
app.use('/users', usersRoutes);
app.use('/api/users', usersApiRoutes);
app.use('/api/products', productsApiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor Insert Coin corriendo en http://localhost:${PORT}`);
});
