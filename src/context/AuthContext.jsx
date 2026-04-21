// src/context/AuthContext.jsx
import React, { useState, useContext, createContext } from 'react';

// 1. Crear el Contexto
// 'createContext' crea un objeto de contexto. Cuando React renderiza un
// componente que se suscribe a este objeto, leerá el valor actual
// del 'Provider' (Proveedor) más cercano en el árbol.
const AuthContext = createContext(null);

// 2. Crear el Componente Proveedor (AuthProvider)
// Este es un componente que envolverá a nuestra aplicación.
// Usará 'useState' para almacenar el estado de autenticación.
export function AuthProvider({ children }) {
  // 3. El Estado
  // Usamos 'useState' para guardar la información del usuario.
  // Inicia en 'null', significando "no autenticado".
  const [user, setUser] = useState(null);

  // 4. Funciones de Lógica de Negocio
  // Creamos funciones que los componentes podrán usar para
  // actualizar este estado.

  // 'login' simula un inicio de sesión guardando los datos del usuario.
  const login = (userData) => {
    setUser(userData);
    // Al llamar a 'setUser', React re-renderizará todos los componentes
    // que estén "escuchando" (consumiendo) este contexto.
  };

  // 'logout' simula un cierre de sesión limpiando el estado.
  const logout = () => {
    setUser(null);
  };

  // 5. El Valor a Proveer
  // Creamos un objeto 'value' que contiene el estado actual ('user')
  // y las funciones que permiten modificarlo ('login', 'logout').
  // Este objeto será accesible para todos los descendientes.
  const value = {
    user,
    login,
    logout,
  };

  // 6. Retornar el Proveedor
  // Usamos el 'AuthContext.Provider' y le pasamos nuestro 'value'.
  // '{children}' es una prop especial en React que representa
  // a todos los componentes que este 'AuthProvider' envolverá (nuestra App).
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 7. Crear un Hook Personalizado (Buena Práctica)
// Creamos una función 'useAuth' que simplifica el acceso al contexto.
// En lugar de importar 'useContext' y 'AuthContext' en cada componente,
// solo importaremos 'useAuth'.
export function useAuth() {
  // 'useContext' es el Hook de React que nos permite "consumir" el valor
  // del contexto más cercano.
  const context = useContext(AuthContext);

  // Si 'context' es 'undefined' (porque se usó fuera de un Provider),
  // lanzamos un error para avisar al desarrollador.
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }

  // Devolvemos el valor (el objeto { user, login, logout }).
  return context;
}
