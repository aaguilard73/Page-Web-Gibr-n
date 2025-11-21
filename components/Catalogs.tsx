import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Download } from "lucide-react";
import { collections } from "../data/collections";
import { COPY } from "../data/copy";
import { SpotlightCard } from "./ui/SpotlightCard";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Catalogs: React.FC = () => (
  <Section id="catalogos" className="bg-white/[0.02]">
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
      <h2 className="text-3xl font-semibold md:text-4xl">{COPY.catalogsTitle}</h2>
      <p className="mt-3 max-w-2xl text-white/70">{COPY.catalogsBody}</p>
    </motion.div>

    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((c) => (
        <SpotlightCard key={c.id} className="p-4" spotlightColor="rgba(200, 161, 90, 0.15)">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-2"><BookOpen className="h-5 w-5" /></div>
            <div className="flex-1">
              <div className="text-xs tracking-[0.18em] uppercase text-white/60">{c.subtitle}</div>
              <div className="mt-1 text-sm font-semibold">{c.title}</div>
              <div className="mt-1 text-xs text-white/70 line-clamp-2">{c.description}</div>
              <a href={c.pdfUrl} download={c.pdfName} className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-white/10 transition">
                Descargar PDF
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  </Section>
);