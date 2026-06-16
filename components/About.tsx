"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    icon: "💎",
    title: "Luxe & Confort",
    desc: "Hébergements d'exception adaptés à chaque époque. Confort moderne garanti dans chaque destination temporelle.",
  },
  {
    icon: "🛡️",
    title: "Sécurité Absolue",
    desc: "Protocoles temporels certifiés par l'Institut de Chronologie Appliquée. Votre sécurité, notre priorité absolue.",
  },
  {
    icon: "🏛️",
    title: "Authenticité Garantie",
    desc: "Plongez dans l'histoire sans altérer la timeline. Nos guides experts vous accompagnent à chaque instant.",
  },
];

const stats = [
  { value: "3", label: "Destinations" },
  { value: "500+", label: "Voyageurs" },
  { value: "100%", label: "Satisfaction" },
  { value: "∞", label: "Souvenirs" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      className="py-24 px-4 bg-gradient-to-b from-[#0d1527] to-[#070b14]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4 block">
            Notre Histoire
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6">
            L&apos;Agence du{" "}
            <span className="gold-text">Voyage Temporel</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Fondée en 2024 par des passionnés d&apos;histoire et de
            technologie, TimeTravel Agency est la première agence de voyage
            temporel de luxe. Nous vous offrons la possibilité unique de
            traverser les siècles et de vivre les moments les plus fascinants
            de l&apos;humanité.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="bg-[#0d1527] border border-[#c9a84c]/15 rounded-2xl p-8 hover:border-[#c9a84c]/40 transition-colors duration-300"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">
                {f.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-white/5 pt-12"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-4xl font-bold gold-text mb-2">
                {s.value}
              </div>
              <div className="text-gray-500 text-xs uppercase tracking-widest">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
