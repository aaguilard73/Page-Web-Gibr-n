import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Posición exacta del mouse/touch
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Física del anillo (efecto de arrastre suave)
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const updatePosition = (x: number, y: number) => {
      mouseX.set(x);
      mouseY.set(y);
      if (!isVisible) setIsVisible(true);
    };

    const moveCursor = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
    };

    const moveTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const { clientX, clientY } = e.touches[0];
        updatePosition(clientX, clientY);
      }
    };

    const handleMouseDown = () => setIsHovered(true);
    const handleMouseUp = () => setIsHovered(false);
    
    // En móvil, touchstart también debería activar el hover visual momentáneo
    const handleTouchStart = (e: TouchEvent) => {
      setIsHovered(true);
      moveTouch(e);
    };
    const handleTouchEnd = () => setIsHovered(false);

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Detectar si estamos sobre un elemento clickeable para expandir el cursor
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.closest("button") ||
        target.closest("a") ||
        window.getComputedStyle(target).cursor === "pointer";

      setIsHovered(!!isClickable);
    };

    // Event Listeners para Mouse
    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);

    // Event Listeners para Touch (Móvil/Tablet)
    window.addEventListener("touchmove", moveTouch, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    // Visibilidad general
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      
      window.removeEventListener("touchmove", moveTouch);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);

      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <>
      {/* CSS Global para ocultar el cursor nativo en TODOS los dispositivos */}
      <style>
        {`
          body, a, button, input, textarea, select {
            cursor: none !important;
          }
          /* Deshabilitar el highlight azul de tap en móviles para mejorar la inmersión */
          * {
            -webkit-tap-highlight-color: transparent;
          }
        `}
      </style>

      {/* Punto central (Posición exacta) - Visible siempre (quitamos hidden/md:block) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x: mouseX, y: mouseY, opacity: isVisible ? 1 : 0 }}
      />

      {/* Anillo exterior (Seguimiento con inercia) - Visible siempre (quitamos hidden/md:block) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-white/30"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0
        }}
        animate={{
          width: isHovered ? 48 : 20,
          height: isHovered ? 48 : 20,
          backgroundColor: isHovered ? "rgba(255, 255, 255, 0.05)" : "transparent",
          borderColor: isHovered ? "rgba(255, 255, 255, 0.6)" : "rgba(255, 255, 255, 0.3)",
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          mass: 0.5
        }}
      />
    </>
  );
};