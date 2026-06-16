export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-[#050810] border-t border-[#c9a84c]/15 py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="text-2xl">⏳</span>
              <div>
                <div
                  className="font-heading text-xl font-bold"
                  style={{ color: "#c9a84c" }}
                >
                  TimeTravel Agency
                </div>
                <div className="text-[9px] text-gray-600 uppercase tracking-[0.2em]">
                  Voyage Temporel de Luxe
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
              Fondée en 2024, TimeTravel Agency est la première agence de
              voyage temporel de luxe. Nous vous offrons des expériences
              uniques à travers les siècles.
            </p>
            <div className="flex gap-3 mt-6">
              {["𝕏", "in", "f"].map((icon) => (
                <div
                  key={icon}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-600 hover:border-[#c9a84c]/40 hover:text-[#c9a84c] transition-colors cursor-pointer text-xs font-bold"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">
              Destinations
            </h4>
            <ul className="space-y-3">
              {[
                { label: "🗼 Paris 1889", href: "#destinations" },
                { label: "🦕 Crétacé -65M ans", href: "#destinations" },
                { label: "🎨 Florence 1504", href: "#destinations" },
              ].map((d) => (
                <li key={d.label}>
                  <a
                    href={d.href}
                    className="text-gray-600 hover:text-[#c9a84c] text-sm transition-colors"
                  >
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>contact@timetravel.agency</li>
              <li>+33 1 23 45 67 89</li>
              <li>Paris, France</li>
              <li className="pt-2">
                <a
                  href="#quiz"
                  className="inline-flex items-center gap-1 text-[#c9a84c] hover:underline text-xs"
                >
                  Trouver ma destination →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-700 text-xs">
            © {year} TimeTravel Agency — Projet pédagogique M1/M2 Digital &
            IA
          </p>
          <div className="flex gap-6">
            {["Mentions légales", "Conditions", "Confidentialité"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-gray-700 hover:text-gray-500 text-xs transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
