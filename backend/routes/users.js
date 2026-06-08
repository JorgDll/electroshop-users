// routes/users.js — Rutas protegidas de usuarios
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/User');
// GET /api/users — Lista todos los usuarios (requiere JWT)
router.get('/', authMiddleware, async (req, res) => {
 try {
 const users = await User.findAll({
 attributes: ['id', 'nombre', 'email', 'foto', 'ultimo_login', 'createdAt']
 });
 res.json({ usuarios: users });
 } catch (err) {
 res.status(500).json({ error: err.message });
 }
});
// GET /api/users/:id — Obtener un usuario por ID (requiere JWT)
router.get('/:id', authMiddleware, async (req, res) => {
 try {
 const user = await User.findByPk(req.params.id, {
 attributes: ['id', 'nombre', 'email', 'foto', 'ultimo_login', 'createdAt']
 });
 if (!user) {
 return res.status(404).json({ error: 'Usuario no encontrado' });
 }
 res.json({ usuario: user });
 } catch (err) {
 res.status(500).json({ error: err.message });
 }
});
module.exports = router;