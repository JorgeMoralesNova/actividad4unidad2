// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Importamos nuestros estilos globales
// 1. Importamos el componente 'BrowserRouter' de la biblioteca
import { BrowserRouter } from 'react-router-dom';
// 2. Importamos nuestro AuthProvider
import { AuthProvider } from './context/AuthContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 3. Envolvemos <App /> con <AuthProvider> */}
      {/* Esto asegura que TODOS los componentes dentro de <App>
      (incluidas todas nuestras páginas y el NavBar)
      puedan acceder al estado de autenticación usando el hook
      'useAuth'. */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
