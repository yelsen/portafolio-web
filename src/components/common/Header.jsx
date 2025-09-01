import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { FaShieldAlt } from 'react-icons/fa';

import { useNavbar } from '@/contexts/NavbarContext';
import { useAdmin } from '@/contexts/AdminContext';
import AdminMessages from '@/components/admin/AdminMessages';
import AdminComments from '@/components/admin/AdminComments';
import AdminLogin from '@/components/admin/AdminLogin';

// import ImgLogo from '../assets/images/BGZENBGIJObulat.png';
const ImgLogo = '/assets/icons/code.png';

// CLIP_PATH: Define la forma personalizada del fondo del header usando CSS clip-path
const CLIP_PATH =
  'polygon(0 0, 100% 0, 100% 80%, 68% 80%, 64% 100%, 36% 100%, 32% 80%, 0 80%)';

const Header = () => {
  // Estado para mostrar/ocultar el menú móvil
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Estado para saber si la página está scrolleada (para cambiar el fondo del header)
  const [isScrolled, setIsScrolled] = useState(false);
  // Estado para mostrar el modal de login de admin
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  // Estado para mostrar el dashboard de admin
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  // Estado para alternar entre mensajes y comentarios en el dashboard
  const [adminView, setAdminView] = useState('messages'); // 'messages' o 'comments'
  
  // Hooks de contexto para controlar la visibilidad del navbar y la autenticación de admin
  const { isNavbarVisible, hideNavbar, showNavbar } = useNavbar();
  const { isAuthenticated, logout } = useAdmin();

  // Detecta el scroll para cambiar el fondo del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Muestra el login o dashboard de admin según autenticación
  const handleAdminAccess = () => {
    if (isAuthenticated) {
      setShowAdminDashboard(true);
      hideNavbar();
    } else {
      setShowAdminLogin(true);
      hideNavbar();
    }
  };

  // Cuando el login de admin es exitoso, muestra el dashboard
  const handleLoginSuccess = () => {
    setShowAdminLogin(false);
    setShowAdminDashboard(true);
    hideNavbar();
  };

  // Cierra el dashboard y muestra el navbar
  const handleAdminLogout = () => {
    logout();
    setShowAdminDashboard(false);
    showNavbar();
  };

  // Cierra el dashboard y muestra el navbar
  const handleCloseAdminDashboard = () => {
    setShowAdminDashboard(false);
    showNavbar();
  };

  // Cierra el login y muestra el navbar
  const handleCloseAdminLogin = () => {
    setShowAdminLogin(false);
    showNavbar();
  };

  // Componente para los enlaces de navegación
  const NavLink = ({ href, children }) => (
    <li>
      <a
        href={href}
        className="relative block text-white font-[Rubik] font-bold text-base tracking-wider py-2 transition-transform duration-300 hover:scale-110 group"
      >
        {children}
        <span className="absolute bottom-1 left-0 block h-[2px] w-0 bg-[#00ffdc] transition-all duration-500 group-hover:w-full"></span>
      </a>
    </li>
  );

  return (
    <>
      <AnimatePresence>
        {isNavbarVisible && (
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 w-full z-50 pointer-events-none"
          >
            {/* Fondo animado con gradiente y sombra, solo si no hay scroll */}
            {!isScrolled && (
              <div
                className="pointer-events-none absolute left-0 right-0 z-10"
                style={{
                  top: '0',
                  height: '90px',
                  WebkitClipPath: CLIP_PATH,
                  clipPath: CLIP_PATH,
                  background: 'linear-gradient(90deg, #00fff0, #00ffdc, #4079ff, #40ffaa, #00fff0)',
                  backgroundSize: '300% 100%',
                  animation: 'gradientShadowMove 6s linear infinite',
                  opacity: 1,
                  filter: 'drop-shadow(0 16px 24px rgba(64,255,170,0.35))',
                }}
              ></div>
            )}

            {/* Barra de navegación principal */}
            <header
              className={`pt-3 pb-3 relative z-20 pointer-events-auto transition-all duration-300
                ${isScrolled
                  ? "glassmorphism-header"
                  : "bg-[#11142F]"
                }`}
              style={{
                WebkitClipPath: CLIP_PATH,
                clipPath: CLIP_PATH,
                ...(isScrolled
                  ? {
                      backgroundColor: "rgba(17, 20, 47, 0.71)",
                      backdropFilter: "blur(7px) saturate(180%)",
                      WebkitBackdropFilter: "blur(7px) saturate(180%)",
                      border: "1px solid rgba(255,255,255,0.125)"
                    }
                  : {}
                )
              }}
            >
              {/* Navegación interna */}
              <nav className="container mx-auto flex items-center justify-between flex-wrap pb-4 px-4">
                
                {/* --- HEADER MÓVIL --- */}
                <div className="w-full flex items-center justify-between md:hidden">
                  {/* Logo y texto a la izquierda */}
                  <a href="#home" className="flex items-center gap-3">
                    <img src={ImgLogo} alt="Bangzen Logo" className="h-12 w-12 flex-shrink-0" />
                    <div>
                      <h1 className="font-moderniz text-sm text-[#00ffdc] whitespace-nowrap">Zain Ahmad Fahrezi</h1>
                      <p className="font-moderniz text-[9px] text-[#000754]" style={{ textShadow: '0.5px 0.5px 0 #00ffdc, -0.5px -0.5px 0 #00ffdc, 0.5px -0.5px 0 #00ffdc, -0.5px 0.5px 0 #00ffdc' }}>
                        Let's see the awesome Experience
                      </p>
                    </div>
                  </a>
                  {/* Botón hamburguesa para abrir/cerrar menú móvil */}
                  <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#00ffdc] text-3xl pointer-events-auto">
                    &#9776;
                  </button>
                </div>

                {/* --- HEADER ESCRITORIO --- */}
                <div className="hidden w-full md:flex items-center justify-around">
                  {/* Navegación izquierda */}
                  <ul className="flex items-center list-none gap-x-20">
                    <NavLink href="#home">Home</NavLink>
                    <NavLink href="#about">About</NavLink>
                  </ul>
                  {/* Logo y texto central */}
                  <a href="#home" className="flex items-center gap-3">
                    <img src={ImgLogo} alt="Bangzen Logo" className="h-12 w-12" />
                    <div className="block">
                      <h1 className="font-moderniz text-base text-[#00ffdc]">Zain Ahmad Fahrezi</h1>
                      <p className="font-moderniz text-[10px] text-[#000754]" style={{ textShadow: '0.5px 0.5px 0 #00ffdc, -0.5px -0.5px 0 #00ffdc, 0.5px -0.5px 0 #00ffdc, -0.5px 0.5px 0 #00ffdc' }}>
                        Let's see the awesome Experience
                      </p>
                    </div>
                  </a>

                  {/* Navegación derecha y botón de admin */}
                  <div className="flex items-center gap-4">
                    <ul className="flex items-center list-none gap-16">
                      <NavLink href="#projects">Project</NavLink>
                      <NavLink href="#contact">Contact</NavLink>
                    </ul>
                    <button
                      onClick={handleAdminAccess}
                      className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-300 pointer-events-auto"
                      title={isAuthenticated ? "Admin Dashboard" : "Admin Login"}
                    >
                      <FaShieldAlt className={`text-lg ${isAuthenticated ? 'text-green-400' : 'text-slate-400'}`} />
                    </button>
                  </div>
                </div>

                {/* --- MENÚ DESPLEGABLE MÓVIL --- */}
                <AnimatePresence>
                  {isMenuOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="w-full basis-full md:hidden"
                    >
                      {/* Lista de enlaces en menú móvil */}
                      <ul className="flex flex-row flex-wrap justify-center items-center gap-x-8 gap-y-3 mt-4 list-none">
                        <NavLink href="#home">Home</NavLink>
                        <NavLink href="#about">About</NavLink>
                        <NavLink href="#projects">Project</NavLink>
                        <NavLink href="#contact">Contact</NavLink>
                        <li>
                          <button
                            onClick={handleAdminAccess}
                            className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-300"
                          >
                            <FaShieldAlt className={`text-lg ${isAuthenticated ? 'text-green-400' : 'text-slate-400'}`} />
                            <span>Admin</span>
                          </button>
                        </li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </nav>
            </header>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de login de admin */}
      <AdminLogin
        isOpen={showAdminLogin}
        onClose={handleCloseAdminLogin}
        onSuccess={handleLoginSuccess}
      />

      {/* Dashboard de admin: alterna entre mensajes y comentarios */}
      {adminView === 'messages' && (
        <AdminMessages
          isOpen={showAdminDashboard}
          onClose={handleCloseAdminDashboard}
        />
      )}
      
      {adminView === 'comments' && (
        <AdminComments
          isOpen={showAdminDashboard}
          onClose={handleCloseAdminDashboard}
        />
      )}

      {/* Botón flotante para cambiar entre mensajes y comentarios en el dashboard */}
      {showAdminDashboard && (
        <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2">
          <button
            onClick={() => setAdminView(adminView === 'messages' ? 'comments' : 'messages')}
            className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2"
          >
            {adminView === 'messages' ? '💬 Comments' : '📧 Messages'}
          </button>
        </div>
      )}

      {/* Animación para el gradiente del fondo */}
      <style>
        {`
          @keyframes gradientShadowMove {
            0% { background-position: 0% 50%; }
            100% { background-position: 100% 50%; }
          }

          html {
            scroll-behavior: smooth;
          }
        `}
      </style>
    </>
  );
};

export default Header;