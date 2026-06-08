// config/passport.js — Estrategia Google OAuth 2.0
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
require('dotenv').config();
passport.use(new GoogleStrategy({
 clientID: process.env.GOOGLE_CLIENT_ID,
 clientSecret: process.env.GOOGLE_CLIENT_SECRET,
 callbackURL: process.env.GOOGLE_CALLBACK_URL,
}, async (accessToken, refreshToken, profile, done) => {
 try {
 // Buscar al usuario por google_id
 let user = await User.findOne({ where: { google_id: profile.id } });
 if (!user) {
 // Primera vez: crear el usuario en la base de datos
 user = await User.create({
 google_id: profile.id,
 nombre: profile.displayName,
 email: profile.emails[0].value,
 foto: profile.photos[0]?.value || null,
 });
 } else {
 // Ya existe: actualizar foto y fecha de último login
 await user.update({
 foto: profile.photos[0]?.value || user.foto,
 ultimo_login: new Date(),
 });
 }return done(null, user); // Pasa el usuario a Express
 } catch (err) {
 return done(err, null);
 }
}));
// Serializar y deserializar para express-session
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
 try {
 const user = await User.findByPk(id);
 done(null, user);
 } catch (err) { done(err); }
});
module.exports = passport;
