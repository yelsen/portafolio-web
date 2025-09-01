import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Instagram } from 'lucide-react';
import Spline from '@splinetool/react-spline';
import DotGrid from './DotGrid';

/**
 * Componente Preloader: muestra una animación de carga inicial con nombre, animación 3D y redes sociales.
 * Cuando termina la animación y la carga de los assets, desaparece y muestra la app principal.
 */
const Preloader = ({ onFinished }) => {
  // Estado para el texto que se va escribiendo tipo máquina de escribir
  const [typedText, setTypedText] = useState('');
  // Estado para mostrar el contenido principal del preloader
  const [showContent, setShowContent] = useState(false);
  // Estado para controlar el efecto de desvanecimiento (fade out)
  const [fadeOut, setFadeOut] = useState(false);
  // Estado para saber si el asset 3D (Spline) ya cargó
  const [isAssetLoaded, setIsAssetLoaded] = useState(false);
  // Texto completo que se va escribiendo
  const fullText = "www.punto.digital.com";

  // Función que se ejecuta cuando el asset 3D termina de cargar
  const handleAssetLoad = () => {
    setIsAssetLoaded(true);
  };

  // Muestra el contenido principal después de medio segundo
  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setShowContent(true);
    }, 500);
    return () => clearTimeout(initialTimer);
  }, []);

  // Efecto principal: animación de escribir y transición de salida
  useEffect(() => {
    if (showContent) {
      // Si aún no se terminó de escribir el texto, sigue escribiendo letra por letra
      if (typedText.length < fullText.length) {
        const typingTimer = setTimeout(() => {
          setTypedText(fullText.slice(0, typedText.length + 1));
        }, 120);
        return () => clearTimeout(typingTimer);
      }

      // Cuando el texto está completo y el asset 3D ya cargó, inicia el fade out y termina el preloader
      else if (typedText.length === fullText.length && isAssetLoaded) {
        const exitTimer = setTimeout(() => {
          setFadeOut(true);
          setTimeout(onFinished, 1000); // Espera la animación de salida
        }, 1500); // Espera un poco antes de salir
        return () => clearTimeout(exitTimer);
      }
    }
  }, [typedText, showContent, fullText, onFinished, isAssetLoaded]);

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          exit={{
            opacity: 0,
            filter: 'blur(10px)',
            transition: { duration: 1, ease: 'easeInOut' }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center text-white bg-[#060010]"
        >
          {/* Fondo de puntos animados */}
          <DotGrid />
          
          {showContent && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
              className="text-center relative z-10 p-4"
            >
              <div className="flex justify-center mb-2 mt-[-24px] md:mt-[-32px]">
                <div className="w-[320px] h-[180px] md:w-[480px] md:h-[260px]">
                  {/* Animación 3D, espera a que cargue para continuar */}
                  <Spline 
                    scene="https://prod.spline.design/FcZ66SFMX1YbF-0I/scene.splinecode" 
                    onLoad={handleAssetLoad}
                  />
                </div>
              </div>
              <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } }}
                className="text-4xl md:text-6xl font-moderniz font-bold mb-4"
              >
                Zain Ahmad Fahrezi
              </motion.h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.8, delay: 0.5 } }}
                className="font-cascadia text-lg md:text-xl text-gray-400 mb-8 break-all"
              >
                {/* Texto animado tipo máquina de escribir */}
                <span>{typedText}</span>
                <span className="animate-blink">|</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.8 } }}
                className="flex justify-center gap-6"
              >
                {/* Iconos de redes sociales */}
                <a href="https://github.com/zainahmadf28" target="_blank" rel="noopener noreferrer" className="hover:text-[#00ffdc] transition-all duration-300 transform hover:scale-110">
                  <Github size={32} />
                </a>
                <a href="https://www.linkedin.com/in/zain-ahmad-fahrezi-7a8a912a7/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00ffdc] transition-all duration-300 transform hover:scale-110">
                  <Linkedin size={32} />
                </a>
                <a href="https://www.instagram.com/zainahmadf" target="_blank" rel="noopener noreferrer" className="hover:text-[#00ffdc] transition-all duration-300 transform hover:scale-110">
                  <Instagram size={32} />
                </a>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;