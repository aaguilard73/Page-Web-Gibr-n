import React from "react";
import { motion } from "framer-motion";
import { ASSETS } from "../data/assets";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Gallery: React.FC = () => (
  <Section id="galeria">
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
      <h2 className="text-3xl font-semibold md:text-4xl">Galería</h2>
      <p className="mt-3 text-white/70">Una mirada rápida al universo visual de GiDo.</p>
    </motion.div>

    <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {[ASSETS.gallery5, ASSETS.gallery6, ASSETS.gallery1, ASSETS.gallery2, ASSETS.gallery3, ASSETS.gallery4].map((src, i) => (
        <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <img src={src} alt={`galeria ${i + 1}`} className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.04] md:h-64" />
        </motion.div>
      ))}
    </div>
  </Section>
);