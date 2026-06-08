// middleware/authMiddleware.js — Verifica JWT en cookie HttpOnly
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();
const authMiddleware = async (req, res, next) => {
 // El token llega automáticamente en la cookie HttpOnly
 const token = req.cookies?.token;
 if (!token) {
 return res.status(401).json({ error: 'Token requerido' });
 }
 try {
 const decoded = jwt.verify(token, process.env.JWT_SECRET);
 // Cargar el usuario completo desde la BD
 req.user = await User.findByPk(decoded.id);
 if (!req.user) {
 return res.status(401).json({ error: 'Usuario no encontrado' });
 }
 next(); // Continúa al siguiente middleware o ruta
 } catch (err) {
 res.status(403).json({ error: 'Token inválido o expirado' });
 }
};
module.exports = authMiddleware;
