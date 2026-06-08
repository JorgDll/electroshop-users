// index.js — Servidor principal
require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const passport = require('./config/passport');
const sequelize = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const app = express();
const PORT = process.env.PORT || 5000;
// CORS: permite peticiones del frontend React
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(cookieParser());
app.use(express.json());
// Sesión necesaria para el flujo OAuth de Passport
app.use(session({
 secret: process.env.JWT_SECRET,
 resave: false,saveUninitialized: false,
}));
// Inicializar Passport
app.use(passport.initialize());
app.use(passport.session());
// Rutas
app.use('/auth', authRoutes);
app.use('/api/users', userRoutes);
app.get('/', (req, res) => {
 res.json({ mensaje: 'ElectroShop Users API', version: '1.0', auth: 'Google OAuth 2.0'
});
});
// Sincronizar modelos con PostgreSQL y arrancar el servidor
sequelize.sync({ alter: true })
 .then(() => {
 console.log('PostgreSQL conectado y tablas sincronizadas');
 app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
 })
 .catch(err => {
 console.error('Error al conectar con PostgreSQL:', err);
 process.exit(1);
 });
