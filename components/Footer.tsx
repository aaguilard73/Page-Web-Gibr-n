import React from "react";
import { Instagram, Mail, Phone } from "lucide-react";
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

export const Footer: React.FC<{ scrollTo: (id: string) => void }> = ({ scrollTo }) => (
  <footer className="border-t border-white/10 py-10">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center">
        <div className="flex items-center gap-3">
          <img src={ASSETS.logo} alt="GiDo" className="h-10 w-10 rounded-full object-cover" />
          <div>
            <div className="text-sm font-semibold tracking-[0.2em] uppercase">GiDo</div>
            <div className="text-xs tracking-[0.18em] text-white/60">ARCHITETTURA D’ARGENTO</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-white/70 md:justify-center">
          {navItems.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)} className="hover:text-white transition">{n.label}</button>
          ))}
        </div>

        <div className="flex gap-3 md:justify-end">
          <a href={SEO.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/80 hover:bg-white/10 transition">
            <Instagram className="h-4 w-4" />Instagram
          </a>
          <a href="mailto:contacto@gido.mx" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/80 hover:bg-white/10 transition">
            <Mail className="h-4 w-4" />Mail
          </a>
          <a href="tel:+525512345678" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/80 hover:bg-white/10 transition">
            <Phone className="h-4 w-4" />Llamar
          </a>
        </div>
      </div>

      <div className="mt-8 text-xs text-white/45">© {new Date().getFullYear()} GiDo — Architettura d’Argento. Todos los derechos reservados.</div>
    </div>
  </footer>
);