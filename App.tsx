import React, { useState, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Collections } from "./components/Collections";
import { Catalogs } from "./components/Catalogs";
import { Process } from "./components/Process";
import { About } from "./components/About";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { SeoHead } from "./components/SeoHead";
import { CustomCursor } from "./components/ui/CustomCursor";
import { MessageCircle, ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-[#0b0c0e] text-white selection:bg-[#c8a15a]/30 selection:text-white">
        <SeoHead />
        <CustomCursor />

        {/* Background glow */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#c8a15a]/10 blur-[120px]" />
          <div className="absolute top-[30%] right-[-10%] h-[420px] w-[420px] rounded-full bg-white/5 blur-[140px]" />
        </div>

        <Navbar scrollTo={scrollTo} />
        <Hero scrollTo={scrollTo} />
        <Collections scrollTo={scrollTo} />
        <Catalogs />
        <Process />
        <About />
        <Gallery />
        <Contact />
        <Footer scrollTo={scrollTo} />

        {/* Botones Flotantes */}
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
          
          {/* Scroll to Top */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                onClick={() => scrollTo("top")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 shadow-lg backdrop-blur-md transition duration-300 hover:bg-white hover:text-black"
                aria-label="Volver arriba"
              >
                <ArrowUp className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* WhatsApp */}
          <a
            href="https://wa.me/525512345678?text=Hola%20me%20interesan%20sus%20piezas%20GiDo"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-white hover:text-black transition duration-300"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </HelmetProvider>
  );
};

export default App;