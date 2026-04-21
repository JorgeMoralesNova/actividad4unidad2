// src/components/NavBar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
// 1. Importamos 'useAuth' para leer el estado de autenticación
import { useAuth } from '../context/AuthContext';

function NavBar() {
  // 2. Obtenemos el estado 'user' y la función 'logout' del contexto
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 3. Manejador para el cierre de sesión
  const handleLogout = () => {
    logout(); // Llama a la función del contexto para limpiar el estado
    navigate('/'); // Opcional: redirige al usuario al inicio
  };

  // 4. Renderizado Condicional
  return (
    <nav>
      {/* 5. Usamos un operador ternario: (condicion ? ... : ...) */}
      {/* Si 'user' NO es 'null' (el usuario está logueado)... */}
      {user ? (
        <>
          {/* Mostramos un saludo y los enlaces privados */}
          <span>Hola, {user.name}!</span>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/perfil">Mi Perfil</Link>
          <Link to="/ventas">Ventas</Link>
          {/* El botón de logout ahora está funcional */}
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          {/* ...de lo contrario (el usuario NO está logueado) */}
          {/* Mostramos solo los enlaces públicos */}
          <Link to="/">Inicio</Link>
          <Link to="/login">Login</Link>
        </>
      )}
    </nav>
  );
}

export default NavBar;
