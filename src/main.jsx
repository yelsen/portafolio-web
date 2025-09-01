import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import Preloader from "@/components/animations/Preloader.jsx";

/**
 * Componente principal que gestiona el estado de carga
 * y alterna entre el Preloader y la aplicación principal.
 */
const Main = () => {
  // Estado para rastrear si el preloader sigue activo
  const [isLoading, setIsLoading] = useState(true);

  // Función callback que será llamada por Preloader cuando termine la animación
  const handlePreloaderFinished = () => {
    setIsLoading(false);
  };

  return (
    <>
      {/* Renderiza condicionalmente Preloader o App según el estado 'isLoading'. */}
      {isLoading ? <Preloader onFinished={handlePreloaderFinished} /> : <App />}
    </>
  );
};

// Renderiza el componente Main en el DOM
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
