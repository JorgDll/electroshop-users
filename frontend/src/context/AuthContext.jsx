// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
 const [user, setUser] = useState(null);
 const [loading, setLoading] = useState(true);
 // Al montar: verificar sesión activa consultando la cookie HttpOnly
 useEffect(() => {
 axios.get('http://localhost:5000/auth/me', { withCredentials: true })
 .then(res => setUser(res.data.usuario))
 .catch(() => setUser(null))
 .finally(() => setLoading(false));
 }, []);
 const login = (userData) => {
 setUser(userData);
 };
 const logout = () => {
 axios.get('http://localhost:5000/auth/logout', { withCredentials: true })
 .finally(() => setUser(null));
 };
 return (
 <AuthContext.Provider value={{ user, loading, login, logout }}>
 {children}
 </AuthContext.Provider>
 );
}
export const useAuth = () => useContext(AuthContext);
