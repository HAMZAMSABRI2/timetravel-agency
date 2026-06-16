"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const destinations = [
  {
    id: "paris",
    era: "Paris — 1889",
    period: "Belle Époque",
    description:
      "Assistez à l'inauguration de la Tour Eiffel et plongez dans l'effervescence de l'Exposition Universelle. Vivez la Paris des cafés littéraires, des impressionnistes et de l'Opéra Garnier.",
    gradient: "from-[#1a0e00] via-[#2d1f08] to-[#6b4c1a]",
    accent: "#c9a84c",
    icon: "🗼",
    price: "15 000€",
    duration: "7 jours",
    badge: "⭐ Populaire",
    activities: [
      "Exposition Universelle",
      "Inauguration de la Tour Eiffel",
      "Cafés et cabarets parisiens",
      "Opéra Garnier",
      "Ateliers impressionnistes",
    ],
  },
  {
    id: "cretace",
    era: "Crétacé — -65M ans",
    period: "Ère des Dinosaures",
    description:
      "Explorez un monde vierge peuplé de dinosaures géants dans des paysages préhistoriques à couper le souffle. Un safari temporel comme nul autre sur Terre.",
    gradient: "from-[#001a00] via-[#0a2d08] to-[#1a5c0a]",
    accent: "#4caf50",
    icon: "🦕",
    price: "25 000€",
    duration: "5 jours",
    badge: "🌿 Aventure",
    activities: [
      "Safari de dinosaures",
      "Flore primitive",
      "Volcans actifs",
      "Rivières ancestrales",
      "Aurores préhistoriques",
    ],
  },
  {
    id: "florence",
    era: "Florence — 1504",
    period: "Renaissance Italienne",
    description:
      "Côtoyez Michel-Ange et Léonard de Vinci dans la Florence des Médicis, berceau de l'art occidental. Assistez à la création des plus grandes œuvres de l'humanité.",
    gradient: "from-[#1a0500] via-[#2d1008] to-[#6b2a0a]",
    accent: "#e8732a",
    icon: "🎨",
    price: "18 000€",
    duration: "6 jours",
    badge: "🎭 Culture",
    activities: [
      "Ateliers de Michel-Ange",
      "Palais des Médicis",
      "Cathédrale Santa Maria del Fiore",
      "Galerie des Offices",
      "Marché aux arts de la Renaissance",
    ],
  },
];

export default function Destinations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section
      id="destinations"
      className="py-24 px-4 bg-gradient-to-b from-[#070b14] to-[#0d1527]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4 block">
            Nos Voyages
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6">
            Destinations <span className="gold-text">Temporelles</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Chaque destination est soigneusement sélectionnée pour offrir une
            expérience inoubliable à travers les âges. Cliquez sur une carte
            pour en savoir plus.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="destination-card rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 cursor-pointer"
              onClick={() =>
                setExpanded(expanded === dest.id ? null : dest.id)
              }
            >
              {/* Gradient header */}
              <div
                className={`bg-gradient-to-br ${dest.gradient} p-8 text-center relative overflow-hidden min-h-[200px] flex flex-col items-center justify-center`}
              >
                <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full border border-white/5" />
                <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full border border-white/5" />
                <div className="text-6xl mb-3">{dest.icon}</div>
                <span className="inline-block text-xs px-3 py-1 rounded-full bg-black/30 text-white/80 mb-3">
                  {dest.badge}
                </span>
                <h3 className="font-heading text-xl font-bold text-white">
                  {dest.era}
                </h3>
                <p className="text-white/50 text-sm mt-1">{dest.period}</p>
              </div>

              {/* Card body */}
              <div className="bg-[#0d1527] p-6">
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {dest.description}
                </p>

                {/* Price & duration row */}
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">
                      À partir de
                    </div>
                    <div
                      className="font-heading text-xl font-bold"
                      style={{ color: dest.accent }}
                    >
                      {dest.price}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">
                      Durée
                    </div>
                    <div className="text-white font-semibold text-sm">
                      {dest.duration}
                    </div>
                  </div>
                </div>

                {/* Expandable activities */}
                <AnimatePresence>
                  {expanded === dest.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 pt-4 mb-4">
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3">
                          Activités incluses
                        </p>
                        <ul className="space-y-2">
                          {dest.activities.map((a) => (
                            <li
                              key={a}
                              className="flex items-center gap-2 text-sm text-gray-300"
                            >
                              <span style={{ color: dest.accent }}>✓</span>
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Toggle button */}
                <button
                  className="w-full py-2.5 rounded-xl text-sm font-medium border transition-all duration-200"
                  style={{
                    borderColor: `${dest.accent}40`,
                    color: dest.accent,
                  }}
                >
                  {expanded === dest.id
                    ? "Masquer les détails ↑"
                    : "Voir les détails ↓"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
