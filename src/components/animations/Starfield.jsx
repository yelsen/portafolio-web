import React from 'react';

/**
 * Componente para generar el efecto de estrellas fugaces (meteoros) de forma aleatoria.
 * @param {object} props - Propiedades del componente.
 * @param {number} [props.shootingStarCount=5] - Cantidad de estrellas fugaces que se mostrarán.
 * @returns {JSX.Element}
 */
const Starfield = ({ shootingStarCount = 5 }) => {
  // Crea un arreglo de elementos de estrellas fugaces según la cantidad indicada
  const shootingStars = Array.from({ length: shootingStarCount }).map((_, i) => (
    <div
      key={`shooting-star-${i}`}
      className="shooting-star"
      style={{
        // Posición inicial aleatoria en la pantalla
        top: `${Math.random() * 80}%`,
        left: `${Math.random() * 100}%`,
        // Duración de la animación aleatoria entre 1 y 3 segundos
        animationDuration: `${Math.random() * 2 + 1}s`,
        // Retraso de la animación aleatorio entre 1 y 6 segundos
        animationDelay: `${Math.random() * 5 + 1}s`,
      }}
    />
  ));

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
      {shootingStars}
    </div>
  );
};

export default Starfield;
