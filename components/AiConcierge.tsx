import React, { useState, useRef, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, Send, X, Sparkles, User, Bot } from "lucide-react";
import { collections } from "../data/collections";
import { motion, AnimatePresence } from "framer-motion";

// Helper to format collection data for the AI context
const collectionsContext = collections.map(c => 
  `Colección: ${c.title} (${c.subtitle}). Descripción: ${c.description}. Mood: ${c.mood.join(", ")}.`
).join("\n");

const SYSTEM_INSTRUCTION = `Eres el "Concierge Digital" de GiDo, una marca de joyería de autor "Architettura d’Argento". 
Tu tono es: Elegante, arquitectónico, minimalista y servicial. Nunca eres insistente.
Tu objetivo: Ayudar al usuario a elegir una colección o pieza basada en sus emociones, estilo o necesidad de regalo.
Información de colecciones:
${collectionsContext}

Reglas:
1. Respuestas breves (máximo 50 palabras).
2. Si recomiendas una colección, menciona por qué encaja con la "arquitectura" o "emoción" del usuario.
3. Si te preguntan precios, di que son piezas únicas y sugiere contactar por WhatsApp.
4. Habla siempre en español.`;

type Message = {
  id: string;
  role: "user" | "model";
  text: string;
};

const SUGGESTIONS = [
  "Ayúdame a elegir un regalo",
  "Busco joyería minimalista",
  "¿Qué es la colección Dinámika?",
  "Joyería para hombre"
];

export const AiConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", role: "model", text: "Bienvenido a GiDo. Soy tu asistente de diseño. ¿Buscas algo minimalista, colorido o escultural?" }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (textInput: string = input) => {
    if (!textInput.trim()) return;
    
    // If the user clicked a suggestion, we need to clear the input box if it had text, 
    // but mostly we just process the suggestion text.
    if (textInput !== input) setInput(""); 

    if (!process.env.API_KEY) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: "user", text: textInput }]);
        setTimeout(() => {
            setMessages(prev => [...prev, { id: "error", role: "model", text: "Lo siento, no puedo conectar con el servidor en este momento (Falta API Key)." }]);
            setIsLoading(false);
        }, 500);
        setInput("");
        return;
    }

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: textInput };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: textInput,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const aiMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: "model", 
        text: response.text || "Disculpa, no pude procesar eso." 
      };
      
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Error AI:", error);
      setMessages((prev) => [...prev, { 
        id: "error", 
        role: "model", 
        text: "Ocurrió un error de conexión. Por favor intenta de nuevo o usa WhatsApp." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        className={`fixed bottom-20 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
            isOpen ? 'opacity-0 pointer-events-none scale-75' : 'bg-gradient-to-br from-[#c8a15a] to-[#fceabb] text-black shadow-[#c8a15a]/20'
        }`}
        aria-label="Asistente GiDo"
      >
        <Sparkles className="h-5 w-5" />
      </motion.button>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-[60] w-[90vw] max-w-[360px] overflow-hidden rounded-2xl border border-white/20 bg-[#0b0c0e]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#c8a15a] to-[#fceabb]">
                  <Sparkles className="h-4 w-4 text-black" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">GiDo Assistant</div>
                  <div className="text-[10px] text-white/60">Powered by Gemini</div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-[350px] overflow-y-auto p-4 no-scrollbar flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                      msg.role === "user"
                        ? "bg-white text-black rounded-tr-none"
                        : "bg-[#1a1c20] text-white/90 rounded-tl-none border border-white/10"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-none bg-[#1a1c20] border border-white/10 px-4 py-3">
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" style={{ animationDelay: "0s" }} />
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" style={{ animationDelay: "0.2s" }} />
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" style={{ animationDelay: "0.4s" }} />
                  </div>
                </div>
              )}
              
              {/* Suggestions */}
              {!isLoading && messages.length === 1 && (
                <div className="mt-4 flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
                   <p className="text-xs text-white/40 uppercase tracking-wider ml-1">Sugerencias</p>
                   <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((sugg, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(sugg)}
                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 hover:bg-white/10 hover:text-white hover:border-white/30 transition text-left"
                      >
                        {sugg}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-white/10 bg-white/5 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe aquí..."
                  className="flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/30 focus:bg-black/50 placeholder:text-white/30 transition"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black transition hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};