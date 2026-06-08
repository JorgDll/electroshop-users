// src/components/AuthCallback.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
export default function AuthCallback() {
 const navigate = useNavigate();
 const { login } = useAuth();
 useEffect(() => {
 // La cookie HttpOnly ya fue establecida por el servidor en el callback de OAuth
 // Solo necesitamos obtener el perfil del usuario
 axios.get('http://localhost:5000/auth/me', { withCredentials: true })
 .then(res => {
 login(res.data.usuario);
 navigate('/dashboard');
 })
 .catch(() => navigate('/'));
 }, []);
 return <p>Autenticando con Google...</p>;
}
