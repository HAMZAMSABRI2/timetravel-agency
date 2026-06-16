"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Accueil", href: "#hero" },
  { label: "L'Agence", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Quiz", href: "#quiz" },
  { label: "Contact", href: "#footer" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#070b14]/95 backdrop-blur-md border-b border-[#c9a84c]/20"
          : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="text-2xl">⏳</span>
          <div>
            <div
              className="font-heading text-lg font-bold leading-tight"
              style={{ color: "#c9a84c" }}
            >
              TimeTravel
            </div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-gray-500">
              Agency
            </div>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-gray-400 hover:text-[#c9a84c] transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#destinations"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border border-[#c9a84c]/60 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-black transition-all duration-200"
        >
          Réserver
        </a>

        {/* Mobile burger */}
        <button
          className="md:hidden text-gray-400 hover:text-[#c9a84c] transition-colors text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0d1527] border-t border-[#c9a84c]/20 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-300 hover:text-[#c9a84c] transition-colors py-3 border-b border-white/5 text-sm"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#destinations"
                onClick={() => setMobileOpen(false)}
                className="mt-4 py-3 rounded-full text-center text-sm font-medium bg-[#c9a84c]/10 border border-[#c9a84c]/40 text-[#c9a84c]"
              >
                Réserver
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
