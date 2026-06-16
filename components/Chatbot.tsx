"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const WELCOME: Message = {
  role: "assistant",
  content:
    "Bienvenue chez TimeTravel Agency ! ✨ Je suis votre conseiller temporel. Vers quelle époque rêvez-vous de voyager ? Paris 1889, le Crétacé ou la Florence de la Renaissance ?",
};

const SUGGESTIONS = [
  "Quelle destination choisir ?",
  "Quels sont vos tarifs ?",
  "Est-ce dangereux ?",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, open]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setShowSuggestions(false);
    const userMsg: Message = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            data.content ||
            "Je suis temporairement indisponible. Réessayez dans un instant.",
        },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: "Connexion temporelle perturbée. Veuillez réessayer.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            className="w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-[#c9a84c]/20"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0d1527] to-[#162038] px-4 py-3 flex items-center justify-between border-b border-[#c9a84c]/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#f0e27a] flex items-center justify-center text-black font-bold text-sm font-heading">
                  T
                </div>
                <div>
                  <div className="text-sm font-semibold text-white leading-tight">
                    Conseiller Temporel
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[10px] text-gray-500">En ligne</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-white transition-colors"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="bg-[#070b14] h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-[#c9a84c] to-[#f0e27a] text-black rounded-2xl rounded-br-sm font-medium"
                        : "bg-[#0d1527] text-gray-200 border border-white/8 rounded-2xl rounded-bl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#0d1527] border border-white/8 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full bg-[#c9a84c]"
                        style={{
                          animation: `bounce 0.8s ease-in-out ${i * 0.15}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Quick suggestions */}
              {showSuggestions && messages.length === 1 && (
                <div className="pt-1 space-y-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="block w-full text-left text-xs px-3 py-2 rounded-xl border border-[#c9a84c]/20 text-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="bg-[#0d1527] border-t border-white/8 p-3 flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Posez votre question..."
                className="flex-1 bg-[#070b14] border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#c9a84c]/40 transition-colors"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c9a84c] to-[#f0e27a] text-black flex items-center justify-center font-bold disabled:opacity-30 transition-opacity hover:shadow-md hover:shadow-[#c9a84c]/20 text-sm"
                aria-label="Envoyer"
              >
                →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#f0e27a] text-black shadow-lg shadow-[#c9a84c]/30 flex items-center justify-center text-2xl"
        aria-label="Ouvrir le chat"
      >
        {open ? "✕" : "💬"}
      </motion.button>
    </div>
  );
}
