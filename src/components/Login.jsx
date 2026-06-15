// src/components/Login.jsx
import { loginWithGoogle } from "../firebase";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const user = await loginWithGoogle();
      if (user) {
        // Al loguearse con éxito con el pop-up, lo mandamos a la ruta protegida
        navigate("/polla");
      }
    } catch (error) {
      console.error(error);
      alert("Hubo un error al intentar iniciar sesión con Google.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Bienvenido a la Polla Mundialista 🏆</h2>
      <p>Debes iniciar sesión con tu cuenta de Google para continuar</p>
      <button 
        onClick={handleLogin} 
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer", borderRadius: "5px" }}
      >
        Iniciar sesión con Google
      </button>
    </div>
  );
};