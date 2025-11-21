import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Gem, Hammer, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { ASSETS } from "../data/assets";
import { COPY } from "../data/copy";
import { GlassCard } from "./ui/GlassCard";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Hero: React.FC<{ scrollTo: (id: string) => void }> = ({ scrollTo }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Enhanced Parallax effect: Image moves against scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  
  const floatingCardY1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const floatingCardY2 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <Section id="top" className="pt-10 md:pt-16">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 items-center" ref={containerRef}>
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <Sparkles className="h-3.5 w-3.5" />
            Joyería de autor · Plata · Perlas · Esmalte
          </div>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">{COPY.tagline}</h1>
          <p className="mt-4 text-base text-white/70 md:text-lg">{COPY.subtagline}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollTo("colecciones")} className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-white/90 transition">
              {COPY.ctaPrimary}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
            <a
              href="https://wa.me/525512345678?text=Hola%20me%20interesan%20sus%20piezas%20GiDo"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              <MessageCircle className="h-4 w-4" />
              {COPY.ctaSecondary}
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 text-sm text-white/60">
            <div className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4" />Plata y materiales nobles</div>
            <div className="inline-flex items-center gap-2"><Hammer className="h-4 w-4" />Taller artesanal</div>
            <div className="inline-flex items-center gap-2"><Gem className="h-4 w-4" />Ediciones limitadas</div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show" className="relative">
          <GlassCard className="p-3 md:p-4 relative z-10">
            <div className="relative overflow-hidden rounded-2xl h-[360px] md:h-[460px]">
              <motion.img 
                style={{ y, scale }}
                src={ASSETS.hero2} 
                alt="Joyería GiDo" 
                className="absolute inset-0 h-[115%] w-full object-cover -top-[5%]" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <div className="text-xs tracking-[0.25em] uppercase text-white/70">GiDo</div>
                  <div className="text-lg font-semibold">Architettura d’Argento</div>
                </div>
                <div className="rounded-full bg-white/10 p-2 backdrop-blur-sm"><ChevronDown className="h-5 w-5" /></div>
              </div>
            </div>
          </GlassCard>

          <motion.div style={{ y: floatingCardY1 }} className="absolute -bottom-6 -left-6 hidden md:block z-20">
            <GlassCard className="w-44 p-2">
              <img src={ASSETS.hero1} alt="Detalle" className="h-28 w-full rounded-xl object-cover" />
              <div className="mt-2 text-xs text-white/70">Detalle artesanal</div>
            </GlassCard>
          </motion.div>
          <motion.div style={{ y: floatingCardY2 }} className="absolute -top-8 -right-6 hidden md:block z-0 opacity-80">
            <GlassCard className="w-48 p-2">
              <img src={ASSETS.hero3} alt="Lifestyle" className="h-28 w-full rounded-xl object-cover" />
              <div className="mt-2 text-xs text-white/70">Piezas en uso real</div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {[ASSETS.gallery1, ASSETS.gallery2, ASSETS.gallery3, ASSETS.gallery4].map((src, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-white/10">
            <img src={src} alt={`GiDo galería ${i + 1}`} className="h-40 w-full object-cover md:h-44 hover:scale-[1.03] transition duration-500" />
          </div>
        ))}
      </div>
    </Section>
  );
};