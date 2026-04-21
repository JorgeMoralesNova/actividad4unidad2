// src/pages/LoginPage.jsx
import React, { useState } from 'react'; // 1. Importamos 'useState' para el estado local
import { useNavigate } from 'react-router-dom'; // 2. Para redirigir tras el login
import { useAuth } from '../context/AuthContext'; // 3. Para usar la función 'login'

function LoginPage() {
  // 4. Estado Local del Formulario
  // Este 'useState' maneja lo que el usuario escribe en el input.
  // Es un estado local porque ningún otro componente necesita saberlo.
  const [username, setUsername] = useState('');

  // 5. Obtenemos los hooks
  const navigate = useNavigate(); // Hook para navegar programáticamente
  const { login } = useAuth(); // Obtenemos la función 'login' de nuestro contexto

  // 6. Manejador del envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que el navegador recargue la página
    if (!username.trim()) return; // Validación simple

    // 7. Simulación de datos de usuario
    // En una app real, aquí harías una llamada a una API.
    const userData = {
      id: 1,
      name: username,
    };

    // 8. Llamada a la función 'login' del Contexto
    // Esto actualizará el estado global, estableciendo 'user' a 'userData'.
    login(userData);

    // 9. Redirección
    // Enviamos al usuario al dashboard, que ahora será accesible.
    navigate('/dashboard');
  };

  // 10. El Formulario (JSX)
  return (
    <div className="page-container">
      <h1>Iniciar Sesión (Pública)</h1>
      {/* 11. Conectamos el 'handleSubmit' al evento 'onSubmit' */}
      <form onSubmit={handleSubmit}>
        <label>
          Nombre de usuario:
          {/* 12. Conectamos el input al estado local */}
          <input
            type="text"
            placeholder="Escribe tu nombre"
            value={username} // El valor del input es controlado por el estado
            onChange={(e) => setUsername(e.target.value)} // Actualiza el estado al escribir
          />
        </label>
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}

export default LoginPage;
