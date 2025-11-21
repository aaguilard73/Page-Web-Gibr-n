import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Sparkles, Users } from "lucide-react";
import { ASSETS } from "../data/assets";
import { COPY } from "../data/copy";
import { GlassCard } from "./ui/GlassCard";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const About: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Staggered parallax for columns
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);

  return (
    <Section id="sobre" className="bg-white/[0.02]">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center" ref={ref}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl font-semibold md:text-4xl">{COPY.aboutTitle}</h2>
          <p className="mt-4 text-white/70">{COPY.aboutBody}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <GlassCard className="px-4 py-3"><div className="flex items-center gap-2 text-sm"><Users className="h-4 w-4" />Ediciones limitadas</div></GlassCard>
            <GlassCard className="px-4 py-3"><div className="flex items-center gap-2 text-sm"><Sparkles className="h-4 w-4" />Personalización</div></GlassCard>
            <GlassCard className="px-4 py-3"><div className="flex items-center gap-2 text-sm"><ShieldCheck className="h-4 w-4" />Calidad y garantía</div></GlassCard>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="grid grid-cols-2 gap-3 h-[500px] overflow-hidden">
            <motion.div style={{ y: y1 }}>
                <GlassCard className="p-2 mb-3"><img src={ASSETS.gallery1} alt="marca 1" className="h-48 w-full rounded-xl object-cover" /></GlassCard>
                <GlassCard className="p-2"><img src={ASSETS.gallery2} alt="marca 2" className="h-48 w-full rounded-xl object-cover" /></GlassCard>
            </motion.div>
            <motion.div style={{ y: y2 }} className="-mt-12">
                <GlassCard className="p-2 mb-3"><img src={ASSETS.gallery3} alt="marca 3" className="h-48 w-full rounded-xl object-cover" /></GlassCard>
                <GlassCard className="p-2"><img src={ASSETS.gallery4} alt="marca 4" className="h-48 w-full rounded-xl object-cover" /></GlassCard>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};