// routes/auth.js — Rutas del flujo OAuth y gestión de sesión
const express = require('express');
const passport = require('../config/passport');
const jwt = require('jsonwebtoken');
const router = express.Router();
require('dotenv').config();
// GET /auth/google — Inicia el flujo OAuth
// El navegador redirige a Google con client_id y scopes
router.get('/google',
 passport.authenticate('google', { scope: ['profile', 'email'] })
);
// GET /auth/google/callback — Google redirige aquí tras el login
router.get('/google/callback',
 passport.authenticate('google', { failureRedirect: '/auth/error' }),
 (req, res) => {
 // Generar JWT con los datos del usuario
 const token = jwt.sign(
 { id: req.user.id, email: req.user.email, nombre: req.user.nombre },
 process.env.JWT_SECRET,
 { expiresIn: '24h' }
 );
 // Almacenar el JWT en una cookie HttpOnly (no accesible desde JS)
 res.cookie('token', token, {
 httpOnly: true,
 sameSite: 'lax',
 maxAge: 24 * 60 * 60 * 1000
 });
 res.redirect(`${process.env.FRONTEND_URL}/auth/callback`);
 });
 // GET /auth/me — Retorna el perfil del usuario autenticado
router.get('/me', require('../middleware/authMiddleware'), (req, res) => {
 res.json({ usuario: req.user });
});
// GET /auth/logout — Cierra la sesión y elimina la cookie
router.get('/logout', (req, res) => {
 req.logout(() => {
 res.clearCookie('token');
 res.json({ mensaje: 'Sesión cerrada correctamente' });
 });
});
// GET /auth/error — Error en autenticación
router.get('/error', (req, res) => {
 res.status(401).json({ error: 'Error en la autenticación con Google' });
});
module.exports = router;