// src/components/ProtectedRoute.jsx
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Escucha en tiempo real si el usuario está logueado o no
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Limpia la suscripción al desmontar el componente
    return () => unsubscribe();
  }, []);

  // Mientras Firebase estipula si hay sesión o no, mostramos un mensaje de carga
  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Cargando validación...</p>;

  // Si no hay ningún usuario activo, lo rebota al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si pasa la validación, renderiza la vista privada
  return children;
};