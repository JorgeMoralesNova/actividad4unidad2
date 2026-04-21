// src/components/RutaProtegida.jsx
import React from 'react';
// 1. Importamos 'Navigate' y 'Outlet' de React Router
// 'Navigate' nos permite redirigir al usuario programáticamente.
// 'Outlet' actúa como un marcador de posición para renderizar rutas anidadas.
import { Navigate, Outlet } from 'react-router-dom';
// 2. Importamos nuestro hook 'useAuth'
import { useAuth } from '../context/AuthContext';

// Este componente no recibe 'children' como prop. Usará 'Outlet'.
function RutaProtegida() {
  // 3. Obtenemos el estado 'user' de nuestro contexto
  const { user } = useAuth();

  // 4. La Lógica de Protección
  if (!user) {
    // 5. Si 'user' es 'null' (no autenticado)...
    // Redirigimos al usuario a la página de login.
    // 'replace' es importante: reemplaza la entrada actual en el historial
    // de navegación, evitando que el usuario use el botón "atrás"
    // para volver a la ruta protegida que intentó visitar.
    return <Navigate to="/login" replace />;
  }

  // 6. Si 'user' SÍ existe (está autenticado)...
  // Renderizamos el componente <Outlet />.
  // <Outlet /> le dice a React Router: "Renderiza aquí el componente
  // de la ruta hija que coincide con la URL actual".
  return <Outlet />;
}

export default RutaProtegida;
