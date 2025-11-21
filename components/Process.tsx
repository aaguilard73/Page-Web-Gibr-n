import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Gem, Hammer, Palette } from "lucide-react";
import { ASSETS } from "../data/assets";
import { COPY } from "../data/copy";
import { GlassCard } from "./ui/GlassCard";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Process: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax: Image moves down as user scrolls down, creating depth against the upward page movement
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <Section id="proceso">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center" ref={ref}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl font-semibold md:text-4xl">{COPY.processTitle}</h2>
          <p className="mt-4 text-white/70">{COPY.processBody}</p>

          <div className="mt-7 grid grid-cols-1 gap-3">
            {[{
              icon: <Palette className="h-5 w-5" />,
              title: "Diseño arquitectónico",
              text: "Bocetamos con lógica de proporción y modularidad.",
            }, {
              icon: <Hammer className="h-5 w-5" />,
              title: "Taller artesanal",
              text: "Construimos desde la estructura hasta el acabado final.",
            }, {
              icon: <Gem className="h-5 w-5" />,
              title: "Materiales nobles",
              text: "Plata, perla, esmalte y minerales seleccionados.",
            }].map((step, i) => (
              <GlassCard key={i} className="p-4 group hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white/10 p-2 group-hover:bg-white/20 transition-colors">{step.icon}</div>
                  <div>
                    <div className="text-sm font-semibold">{step.title}</div>
                    <div className="mt-1 text-sm text-white/70">{step.text}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <GlassCard className="p-3">
            <div className="h-[420px] overflow-hidden rounded-2xl relative">
              <motion.img 
                style={{ y }}
                src={ASSETS.gallery5} 
                alt="Proceso artesanal" 
                className="absolute inset-0 h-[130%] w-full object-cover -top-[15%]" 
              />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
};