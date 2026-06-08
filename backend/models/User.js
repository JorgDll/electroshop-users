// models/User.js — Modelo de usuario para autenticación con Google
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = sequelize.define('User', {
 id: {
 type: DataTypes.INTEGER,
 primaryKey: true,
 autoIncrement: true,
 },
 google_id: {
 type: DataTypes.STRING,
 allowNull: false,
 comment: 'ID único de la cuenta de Google del usuario'
 },
 nombre: {
 type: DataTypes.STRING,
 allowNull: false,
 },
 email: {
 type: DataTypes.STRING,
 allowNull: false,
 },
 foto: {
 type: DataTypes.TEXT,
 allowNull: true,
 comment: 'URL de la foto de perfil de Google'
 },
 ultimo_login: {
 type: DataTypes.DATE,
 defaultValue: DataTypes.NOW,
 },
}, {
 tableName: 'usuarios',
 timestamps: true,
 indexes: [
   { unique: true, fields: ['google_id'] },
   { unique: true, fields: ['email'] },
 ],
});
module.exports = User;