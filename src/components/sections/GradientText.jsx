import { useState, useEffect } from "react";

// Define los textos que se mostrarán de forma alternada
const TEXTS_TO_TYPE = ["Desarrollador Full Stack", "Diseñador Web"];

// Componente principal
export default function LoopingGradientText({
  className = "",
  colors = ["#ffaa40", "#9c40ff", "#ffaa40"],
  animationSpeed = 3,
  typingSpeed = 100,
  deletingSpeed = 75,
  pauseDuration = 2000,
}) {
  // Estado para saber qué texto se está mostrando
  const [textIndex, setTextIndex] = useState(0);
  // Estado para el texto que se va escribiendo/le borrando
  const [displayedText, setDisplayedText] = useState("");
  // Estado para saber si está borrando el texto
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentText = TEXTS_TO_TYPE[textIndex];

      // Lógica para borrar el texto
      if (isDeleting) {
        if (displayedText.length > 0) {
          setDisplayedText(currentText.substring(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setTextIndex((prevIndex) => (prevIndex + 1) % TEXTS_TO_TYPE.length);
        }
      }

      // Lógica para escribir el texto
      else {
        if (displayedText.length < currentText.length) {
          setDisplayedText(currentText.substring(0, displayedText.length + 1));
        } else {
          // Pausa un momento después de terminar de escribir
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      }
    };

    const typingInterval = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(handleTyping, typingInterval);

    // Limpia el timeout cuando el componente se desmonta
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex, deletingSpeed, typingSpeed, pauseDuration]);

  // Estilo para el gradiente animado
  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
    animationDuration: `${animationSpeed}s`,
  };

  return (
    // Contenedor principal transparente
    <div className={`relative flex w-full items-center justify-start ${className}`}>
      {/* Texto con gradiente */}
      <div
        className="inline-block relative z-2 text-left text-xl lg:text-3xl font-medium text-transparent bg-cover animate-gradient"
        style={{
          ...gradientStyle,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          backgroundSize: "300% 100%",
        }}
      >
        {/* Muestra el texto que se está escribiendo */}
        <span>{displayedText}</span>

        {/* Cursor animado tipo máquina de escribir */}
        <span
          className="ml-1 inline-block h-5 w-0.5 animate-blink bg-white"
          style={{ height: "1.25em", verticalAlign: "bottom" }}
        />
      </div>
    </div>
  );
}