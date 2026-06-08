// src/components/Dashboard.jsx
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Dashboard() {
 const { user, logout } = useAuth();
 const navigate = useNavigate();
 const handleLogout = () => {
 logout();
 navigate('/');
 };
 if (!user) return <p>Cargando...</p>;
 return (
 <div style={{ padding:'2rem', fontFamily:'Arial, sans-serif' }}>
 <h1>Bienvenido, {user.nombre} 👋</h1>
 {user.foto && (
 <img src={user.foto} alt='Foto de perfil'
 style={{ borderRadius:'50%', width:'80px', height:'80px' }} />
 )}
 <p><strong>Email:</strong> {user.email}</p>
 <p><strong>Último acceso:</strong> {new
Date(user.ultimo_login).toLocaleString()}</p>
 <button onClick={handleLogout}
 style={{ padding:'10px 20px', marginTop:'1rem',
 background:'#e53e3e', color:'white', border:'none',
borderRadius:'6px', cursor:'pointer' }}>
 Cerrar sesión
 </button>
 </div>
 );
}