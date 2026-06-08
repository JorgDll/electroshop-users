// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Login';
import AuthCallback from './components/AuthCallback';
import Dashboard from './components/Dashboard';
import PrivateRoute from './components/PrivateRoute';
export default function App() {
 return (
 <AuthProvider>
 <BrowserRouter>
 <Routes>
 <Route path='/' element={<Login />} />
 <Route path='/auth/callback' element={<AuthCallback />} />
 <Route path='/dashboard' element={
 <PrivateRoute>
  <Dashboard />
 </PrivateRoute>
 } />
 </Routes>
 </BrowserRouter>
 </AuthProvider>
 );
}
