import React from "react";
import { motion } from "framer-motion";
import { Download, MessageCircle } from "lucide-react";
import { collections } from "../data/collections";
import { Chip } from "./ui/Chip";
import { SpotlightCard } from "./ui/SpotlightCard";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Collections: React.FC<{ scrollTo: (id: string) => void }> = ({ scrollTo }) => {
  return (
    <Section id="colecciones">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <h2 className="text-3xl font-semibold md:text-4xl">Colecciones</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Seis líneas definen el universo GiDo: ritmo, arquitectura esencial, luz, color, jardines florales y una línea masculina contemporánea.
        </p>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {collections.map((c) => (
          <motion.article key={c.id} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <SpotlightCard className="h-full flex flex-col" spotlightColor="rgba(255, 255, 255, 0.1)">
              <div className="grid grid-cols-1 md:grid-cols-5 h-full">
                <div className="md:col-span-2 h-64 md:h-auto">
                  <img src={c.image} alt={c.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-5 md:col-span-3 md:p-6 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="text-xs tracking-[0.25em] uppercase text-white/60">{c.subtitle}</div>
                    <h3 className="mt-2 text-2xl font-semibold">{c.title}</h3>
                    <p className="mt-3 text-sm text-white/70">{c.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {c.mood.map((m) => (<Chip key={m}>{m}</Chip>))}
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button onClick={() => scrollTo("contacto")} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-white/90 transition">
                      Pedir info
                      <MessageCircle className="h-3.5 w-3.5" />
                    </button>
                    <a href={c.pdfUrl} download={c.pdfName} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition">
                      Descargar catálogo PDF
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};