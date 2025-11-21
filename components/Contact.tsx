import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { COPY } from "../data/copy";
import { GlassCard } from "./ui/GlassCard";
import { Section } from "./ui/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Contact: React.FC = () => (
  <Section id="contacto" className="bg-white/[0.02]">
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <h2 className="text-3xl font-semibold md:text-4xl">{COPY.contactTitle}</h2>
        <p className="mt-4 text-white/70">{COPY.contactBody}</p>

        <div className="mt-6 grid gap-3">
          <a href="https://wa.me/525512345678" target="_blank" rel="noreferrer" className="block">
            <GlassCard className="p-4 group hover:bg-white/10 transition-colors duration-300 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/5 p-2.5 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-green-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">WhatsApp</div>
                  <div className="text-sm text-white/70">+52 55 1234 5678</div>
                </div>
              </div>
            </GlassCard>
          </a>
          
          <a href="mailto:contacto@gido.mx" className="block">
            <GlassCard className="p-4 group hover:bg-white/10 transition-colors duration-300 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/5 p-2.5 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-blue-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Correo</div>
                  <div className="text-sm text-white/70">contacto@gido.mx</div>
                </div>
              </div>
            </GlassCard>
          </a>

          <div className="block">
            <GlassCard className="p-4 group hover:bg-white/10 transition-colors duration-300 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/5 p-2.5 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-red-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">CDMX</div>
                  <div className="text-sm text-white/70">San Ángel · Bazares y ferias</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <GlassCard className="p-5 md:p-6">
          <form onSubmit={(e) => {e.preventDefault(); alert("Gracias. Conectamos este formulario más adelante.");}} className="grid gap-3">
            <label className="grid gap-1"><span className="text-xs text-white/70">Nombre</span>
              <input required className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/30 placeholder:text-white/30" placeholder="Tu nombre" />
            </label>
            <label className="grid gap-1"><span className="text-xs text-white/70">Email</span>
              <input required type="email" className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/30 placeholder:text-white/30" placeholder="tu@email.com" />
            </label>
            <label className="grid gap-1"><span className="text-xs text-white/70">WhatsApp</span>
              <input className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/30 placeholder:text-white/30" placeholder="+52 55 ..." />
            </label>
            <label className="grid gap-1"><span className="text-xs text-white/70">Mensaje / Colección de interés</span>
              <textarea required rows={4} className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/30 placeholder:text-white/30" placeholder="Cuéntanos qué te interesa..." />
            </label>
            <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-white/90 transition">
              Enviar mensaje
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-[11px] text-white/50">No compartimos tus datos. Solo los usamos para atender tu solicitud.</p>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  </Section>
);