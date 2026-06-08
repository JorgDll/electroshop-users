// src/components/PrivateRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function PrivateRoute({ children }) {
 const { user, loading } = useAuth();
 if (loading) return <p>Verificando sesión...</p>;
 // Si no hay usuario autenticado, redirigir al login
 return user ? children : <Navigate to='/' replace />;
}