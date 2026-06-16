"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    q: "Quel type d'expérience recherchez-vous ?",
    options: [
      { label: "Culturelle et artistique", value: "florence" },
      { label: "Aventure et nature sauvage", value: "cretace" },
      { label: "Élégance et raffinement urbain", value: "paris" },
    ],
  },
  {
    q: "Votre période préférée ?",
    options: [
      { label: "Histoire moderne (XIXe siècle)", value: "paris" },
      { label: "Temps anciens et origines de la vie", value: "cretace" },
      { label: "Renaissance et classicisme", value: "florence" },
    ],
  },
  {
    q: "Vous préférez :",
    options: [
      { label: "L'effervescence d'une grande ville", value: "paris" },
      { label: "La nature sauvage et les grands espaces", value: "cretace" },
      { label: "L'art, l'architecture et la beauté", value: "florence" },
    ],
  },
  {
    q: "Votre activité idéale en voyage :",
    options: [
      { label: "Visiter des monuments historiques", value: "paris" },
      { label: "Observer une faune extraordinaire", value: "cretace" },
      { label: "Explorer des musées et ateliers d'artistes", value: "florence" },
    ],
  },
];

const results = {
  paris: {
    title: "Paris 1889",
    subtitle: "Belle Époque",
    icon: "🗼",
    desc: "Votre âme est celle d'un dandy de la Belle Époque ! Paris en 1889 vous attend avec ses cafés littéraires, l'Exposition Universelle et l'inauguration de la Tour Eiffel. Une immersion dans le Paris le plus flamboyant de l'Histoire.",
    price: "15 000€",
    gradient: "from-amber-900 to-yellow-700",
    color: "#c9a84c",
  },
  cretace: {
    title: "Crétacé — -65M ans",
    subtitle: "Ère des Dinosaures",
    icon: "🦕",
    desc: "L'aventurier en vous réclame les grands espaces ! Le Crétacé vous offrira un safari de dinosaures unique, des paysages préhistoriques à couper le souffle et une nature vierge comme vous n'en avez jamais vue.",
    price: "25 000€",
    gradient: "from-green-900 to-emerald-700",
    color: "#4caf50",
  },
  florence: {
    title: "Florence 1504",
    subtitle: "Renaissance Italienne",
    icon: "🎨",
    desc: "Votre sensibilité artistique vous guide vers la Florence des Médicis. Côtoyez Michel-Ange et Léonard de Vinci, et vivez au cœur de la plus grande révolution artistique et intellectuelle de l'Histoire.",
    price: "18 000€",
    gradient: "from-orange-900 to-amber-700",
    color: "#e8732a",
  },
} as const;

type Destination = keyof typeof results;

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<Destination | null>(null);

  const handleNext = () => {
    if (!selected) return;
    const newAnswers = [...answers, selected];

    if (step === questions.length - 1) {
      const counts: Record<string, number> = {};
      newAnswers.forEach((a) => (counts[a] = (counts[a] || 0) + 1));
      const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setResult(winner as Destination);
    } else {
      setAnswers(newAnswers);
      setStep(step + 1);
      setSelected(null);
    }
  };

  const handleBack = () => {
    setSelected(answers[step - 1] || null);
    setAnswers(answers.slice(0, -1));
    setStep(step - 1);
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setSelected(null);
    setResult(null);
  };

  return (
    <section
      id="quiz"
      className="py-24 px-4 bg-gradient-to-b from-[#0d1527] to-[#070b14]"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4 block">
            Personnalisé
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Trouvez votre{" "}
            <span className="gold-text">Destination Idéale</span>
          </h2>
          <p className="text-gray-400">
            Répondez à 4 questions pour découvrir le voyage temporel fait pour
            vous.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* Quiz */}
          {!result ? (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
              className="bg-[#0d1527] border border-[#c9a84c]/20 rounded-2xl p-8"
            >
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>
                    Question {step + 1} / {questions.length}
                  </span>
                  <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#c9a84c] to-[#f0e27a] rounded-full"
                    initial={{
                      width: `${(step / questions.length) * 100}%`,
                    }}
                    animate={{
                      width: `${((step + 1) / questions.length) * 100}%`,
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>

              <h3 className="font-heading text-2xl font-bold text-white mb-6">
                {questions[step].q}
              </h3>

              <div className="space-y-3 mb-8">
                {questions[step].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelected(opt.value)}
                    className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 text-sm ${
                      selected === opt.value
                        ? "border-[#c9a84c] bg-[#c9a84c]/10 text-white"
                        : "border-white/10 text-gray-400 hover:border-white/25 hover:text-gray-200"
                    }`}
                  >
                    <span className="mr-3 text-[#c9a84c]">
                      {selected === opt.value ? "◉" : "○"}
                    </span>
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                {step > 0 && (
                  <button
                    onClick={handleBack}
                    className="flex-1 py-3 rounded-xl border border-white/15 text-gray-500 hover:border-white/30 hover:text-gray-300 transition-all text-sm"
                  >
                    ← Retour
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={!selected}
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    selected
                      ? "bg-gradient-to-r from-[#c9a84c] to-[#f0e27a] text-black hover:shadow-lg hover:shadow-[#c9a84c]/20"
                      : "bg-gray-800 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  {step === questions.length - 1
                    ? "Voir ma destination ✨"
                    : "Suivant →"}
                </button>
              </div>
            </motion.div>
          ) : (
            /* Result */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, type: "spring", damping: 20 }}
              className="bg-[#0d1527] border border-[#c9a84c]/20 rounded-2xl overflow-hidden"
            >
              <div
                className={`bg-gradient-to-br ${results[result].gradient} p-10 text-center`}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="text-7xl mb-4"
                >
                  {results[result].icon}
                </motion.div>
                <p className="text-white/70 text-sm uppercase tracking-widest mb-2">
                  Votre destination idéale
                </p>
                <h3 className="font-heading text-3xl font-bold text-white">
                  {results[result].title}
                </h3>
                <p className="text-white/60 mt-1">{results[result].subtitle}</p>
              </div>

              <div className="p-8">
                <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                  {results[result].desc}
                </p>
                <div className="flex justify-between items-center mb-6 p-4 bg-black/20 rounded-xl border border-white/5">
                  <span className="text-gray-500 text-sm">Prix de départ</span>
                  <span
                    className="font-heading text-xl font-bold"
                    style={{ color: results[result].color }}
                  >
                    {results[result].price} / personne
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={reset}
                    className="flex-1 py-3 rounded-xl border border-white/15 text-gray-500 hover:border-white/30 hover:text-gray-300 transition-all text-sm"
                  >
                    Recommencer
                  </button>
                  <a
                    href="#destinations"
                    className="flex-1 py-3 rounded-xl text-center font-semibold text-sm bg-gradient-to-r from-[#c9a84c] to-[#f0e27a] text-black hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all"
                  >
                    Réserver maintenant
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
