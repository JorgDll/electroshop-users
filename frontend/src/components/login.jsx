// src/components/Login.jsx
export default function Login() {
 const handleGoogleLogin = () => {
 // Redirigir al backend que inicia el flujo OAuth
 window.location.href = 'http://localhost:5000/auth/google';
 };
 return (
 <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
 justifyContent:'center', minHeight:'100vh', gap:'1.5rem' }}>
 <h1>ElectroShop</h1>
 <h2>Sistema de Gestión de Usuarios</h2>
 <button
 onClick={handleGoogleLogin}
 style={{ padding:'12px 24px', fontSize:'16px', cursor:'pointer',
 background:'#4285F4', color:'white', border:'none', borderRadius:'8px'
}}
 >
 🔐 Iniciar sesión con Google
 </button>
 <p style={{ color:'#666', fontSize:'14px' }}>
 Solo se permite acceso mediante cuenta de Google
 </p>
 </div>
 );
}