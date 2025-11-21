import { ASSETS } from "./assets";

export type Collection = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  mood: string[];
  image: string;
  pdfUrl: string;
  pdfName: string;
};

export const collections: Collection[] = [
  {
    id: "dinamika",
    title: "Dinámika",
    subtitle: "Ritmo y carácter",
    description:
      "Audacia, sobriedad, dulzura, fuerza y vanguardia en secuencias que exaltan la identidad.",
    mood: ["ritmo", "identidad", "vanguardia"],
    image: ASSETS.gallery4,
    pdfUrl: ASSETS.pdfDinamika,
    pdfName: "GiDo_Dinamika.pdf",
  },
  {
    id: "arketipika",
    title: "Arketípika",
    subtitle: "Arquitectura esencial",
    description:
      "Frecuencia y color: sinfonía visual de plata, acero y perlas como símbolos universales de eternidad.",
    mood: ["minimal", "atemporal", "arquitectónico"],
    image: ASSETS.hero1,
    pdfUrl: ASSETS.pdfArketipika,
    pdfName: "GiDo_Arketipika.pdf",
  },
  {
    id: "luminika",
    title: "Lumínika",
    subtitle: "Luz y simplicidad",
    description:
      "Cristales que refractan tus recuerdos: luz, forma y simplicidad arquitectónica convertidas en joya.",
    mood: ["luz", "trama", "fluidez"],
    image: ASSETS.hero2,
    pdfUrl: ASSETS.pdfLuminika,
    pdfName: "GiDo_Luminika.pdf",
  },
  {
    id: "kromatika",
    title: "Kromátika",
    subtitle: "Color con propósito",
    description:
      "Gemas que vibran con tu esencia: el color como lenguaje emocional y diseño como expresión personal.",
    mood: ["color", "arte", "contraste"],
    image: ASSETS.hero3,
    pdfUrl: ASSETS.pdfKromatika,
    pdfName: "GiDo_Kromatika.pdf",
  },
  {
    id: "jardins",
    title: "Jardins et Fleurs 2024",
    subtitle: "Flor, glamour y cloisonné",
    description:
      "Belleza floral y glamour francés: un ballet entre lo natural y lo arquitectónico con elegancia atemporal.",
    mood: ["cloisonné", "floral", "lujo"],
    image: ASSETS.gallery3,
    pdfUrl: ASSETS.pdfJardins,
    pdfName: "GiDo_JardinsEtFleurs2024.pdf",
  },
  {
    id: "antropika",
    title: "Antrópika (Uomo)",
    subtitle: "Masculinidad contemporánea",
    description:
      "Joyería con carácter arquitectónico: sobriedad y fuerza para el hombre moderno.",
    mood: ["masculino", "sobrio", "vanguardia"],
    image: ASSETS.gallery6,
    pdfUrl: ASSETS.pdfAntropika,
    pdfName: "GiDo_Antropika.pdf",
  },
];