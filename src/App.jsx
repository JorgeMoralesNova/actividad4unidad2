// src/App.jsx
import React from 'react';
// 1. Importamos los componentes necesarios de React Router
import { Routes, Route } from 'react-router-dom';
// 2. Importamos nuestro NavBar
import NavBar from './components/NavBar';
// 3. Importamos todas las páginas que creamos
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PerfilPage from './pages/PerfilPage';
import VentasPage from './pages/VentasPage';
import NotFoundPage from './pages/NotFoundPage';
// 4. Importamos nuestro componente de seguridad
import RutaProtegida from './components/RutaProtegida';

function App() {
  return (
    // Usamos un Fragmento (<>) para agrupar elementos sin añadir un div extra
    <>
      {/* 5. El NavBar se renderiza aquí, fuera de <Routes> */}
      {/* Esto significa que el NavBar será visible en TODAS las páginas. */}
      <NavBar />
      {/* 6. <Routes> es el contenedor principal para todas las definiciones de rutas */}
      <Routes>
        {/* --- Rutas Públicas --- */}
        {/* Estas rutas están como antes, accesibles para todos */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* --- Rutas Protegidas --- */}
        {/* 7. Creamos una "Ruta Contenedora" o "Layout Route" */}
        {/* Esta ruta usa <RutaProtegida> como su 'element'. */}
        {/* No tiene 'path', por lo que siempre coincide con sus rutas hijas. */}
        <Route element={<RutaProtegida />}>
          {/* 8. Anidamos las rutas que queremos proteger DENTRO de la ruta contenedora */}
          {/* Ahora, para acceder a '/dashboard', React Router primero renderizará
          <RutaProtegida>. Si el usuario está logueado, <RutaProtegida>
          renderizará el <Outlet />, y el <Outlet /> renderizará <DashboardPage />.
          Si no está logueado, <RutaProtegida> renderizará <Navigate to="/login" />. */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/ventas" element={<VentasPage />} />
        </Route>

        {/* --- Ruta 404 --- */}
        {/* El 'path="*"' coincide con CUALQUIER ruta que no haya coincidido antes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
