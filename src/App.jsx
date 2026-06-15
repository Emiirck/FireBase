// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "./components/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { logout } from "./firebase";

// Vista interna privada una vez que el usuario se loguea con éxito
const ContenidoPolla = () => {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🏆 Panel de la Polla Mundialista 🏆</h1>
      <p>Pronto verás tus resultados!!, Gracias por participar!</p>
      <button 
        onClick={logout} 
        style={{ padding: "8px 15px", backgroundColor: "#ff4d4d", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública: login de acceso */}
        <Route path="/login" element={<Login />} />

        {/* Ruta privada protegida por el componente guardián */}
        <Route 
          path="/polla" 
          element={
            <ProtectedRoute>
              <ContenidoPolla />
            </ProtectedRoute>
          } 
        />

        {/* Manejo de rutas inexistentes o redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;