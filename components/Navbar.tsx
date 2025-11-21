import React, { useState, useEffect } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { ASSETS } from "../data/assets";
import { SEO } from "../data/seo";

const navItems = [
  { id: "colecciones", label: "Colecciones" },
  { id: "catalogos", label: "Catálogos PDF" },
  { id: "proceso", label: "Proceso" },
  { id: "sobre", label: "Marca" },
  { id: "galeria", label: "Galería" },
  { id: "contacto", label: "Contacto" },
];

export const Navbar: React.FC<{ scrollTo: (id: string) => void }> = ({ scrollTo }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Bloquear scroll cuando el menú móvil está abierto
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [menuOpen]);

  // Safe easing curve for animations
  const easeCinematic: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: "afterChildren",
        duration: 0.3
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        ease: easeCinematic,
        duration: 0.8,
      },
    },
    exit: { 
      opacity: 0, 
      y: 10,
      transition: { duration: 0.3, ease: "easeIn" }
    },
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0b0c0e]/80 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 lg:px-12 relative z-50">
          
          {/* Brand Logo */}
          <button 
            onClick={() => { scrollTo("top"); setMenuOpen(false); }} 
            className="flex items-center gap-3 group relative z-50" 
            aria-label="Ir al inicio"
          >
            <img 
              src={ASSETS.logo} 
              alt="GiDo logo" 
              className="h-10 w-10 rounded-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
            />
            <div className="leading-tight text-left">
              <div className="text-sm font-semibold tracking-[0.22em] uppercase text-white">GiDo</div>
              <div className="text-[10px] md:text-[11px] tracking-[0.18em] text-white/60">ARCHITETTURA D’ARGENTO</div>
            </div>
          </button>

          {/* Desktop Nav (Visible ONLY on Large screens 1024px+) */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="group relative text-xs font-medium uppercase tracking-widest text-white/70 hover:text-white transition-colors py-2"
              >
                {item.label}
                {/* Architectural Hover Line */}
                <span className="absolute bottom-0 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-white transition-all duration-300 ease-out group-hover:w-full" />
              </button>
            ))}
            
            <div className="h-4 w-[1px] bg-white/20 mx-2" />

            <a
              href={SEO.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 text-xs uppercase tracking-wider text-white/80 hover:text-white transition-all"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              <span className="hidden xl:inline">Instagram</span>
            </a>
          </nav>

          {/* Mobile/Tablet Toggle Button (Visible on < LG screens) */}
          <div className="lg:hidden z-50 relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="group flex items-center justify-center p-2 text-white transition-all"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Menú</span>
                <Menu className="h-6 w-6" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* LUXURY FULL SCREEN OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="overlay"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
            className="fixed inset-0 z-[100] bg-[#0b0c0e] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
          >
             {/* Decorative background glow */}
             <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] right-[-20%] h-[70vh] w-[70vh] rounded-full bg-[#c8a15a]/10 blur-[150px]" />
                <div className="absolute bottom-[-10%] left-[-10%] h-[60vh] w-[60vh] rounded-full bg-white/5 blur-[120px]" />
             </div>

             {/* Close Button */}
             <button 
                onClick={() => setMenuOpen(false)}
                className="absolute top-6 right-5 p-4 text-white/60 hover:text-white transition-colors z-[101]"
             >
                <X className="h-8 w-8" />
             </button>
             
            {/* Scrollable container for content */}
            <div className="flex min-h-full flex-col items-center justify-center py-20 md:py-10">
              <nav className="relative z-10 flex flex-col items-center gap-5 md:gap-8 w-full px-6 text-center">
                
                <motion.div variants={itemVariants} className="mb-4">
                   <div className="text-xs tracking-[0.3em] text-white/40 uppercase">Navegación</div>
                </motion.div>

                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    variants={itemVariants}
                    onClick={() => {
                      setMenuOpen(false);
                      setTimeout(() => scrollTo(item.id), 500);
                    }}
                    className="group relative"
                  >
                    <span className="block text-2xl md:text-4xl font-light tracking-[0.15em] uppercase text-white/90 transition-all duration-500 group-hover:text-white group-hover:scale-105">
                      {item.label}
                    </span>
                  </motion.button>
                ))}
                
                <motion.div
                  variants={itemVariants}
                  className="mt-8 md:mt-10 h-[1px] w-16 bg-white/20"
                 />

                <motion.div variants={itemVariants} className="flex flex-col items-center gap-5 mt-2">
                  <a
                    href={SEO.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/50 hover:text-[#c8a15a] transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                  <p className="text-[10px] text-white/20 tracking-widest">
                    EST. 2004 · MÉXICO
                  </p>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};