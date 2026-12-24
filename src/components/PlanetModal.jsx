import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock3, Gauge, Moon, Orbit, Thermometer, X } from "lucide-react";

export default function PlanetModal({ planet, onClose }) {
  return (
    <AnimatePresence>
      {planet && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/65 p-3 backdrop-blur-md md:items-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.article
            initial={{ y: 80, opacity: 0, scale: .97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: .98 }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-[2rem] border border-white/10 bg-[#070a14]/95 shadow-[0_40px_120px_rgba(0,0,0,.8)]"
          >
            <div className="absolute inset-x-0 top-0 h-64 opacity-20 blur-3xl" style={{ background: `radial-gradient(circle, ${planet.color}, transparent 65%)` }} />
            <button onClick={onClose} className="icon-button absolute right-5 top-5 z-10"><X size={18}/></button>
            <div className="relative grid gap-8 p-6 md:grid-cols-[.8fr_1.2fr] md:p-10">
              <div className="grid min-h-[330px] place-items-center overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/30">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: planet.id === "sun" ? 28 : 18, ease: "linear", repeat: Infinity }}
                  className="planet-detail-orb" style={{
                    "--planet": planet.color,
                    "--planet2": planet.secondary || planet.accent || "#ff5f00",
                    width: `${Math.min(230, 120 + planet.radius * 38)}px`,
                    height: `${Math.min(230, 120 + planet.radius * 38)}px`
                  }}>
                  {planet.rings && <span className="planet-ring" />}
                </motion.div>
              </div>

              <div className="py-2">
                <div className="mb-3 text-[10px] uppercase tracking-[.32em] text-cyan-300/70">{planet.type}</div>
                <h2 className="font-display text-5xl font-semibold uppercase tracking-tight md:text-7xl">{planet.name}</h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[.22em] text-white/35">{planet.subtitle}</p>
                <p className="mt-7 max-w-2xl text-sm leading-7 text-white/58">{planet.overview}</p>

                <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {[
                    [Thermometer, "Temperature", planet.temperature],
                    [Gauge, "Gravity", planet.gravity],
                    [Clock3, "Day", planet.day],
                    [Orbit, "Year", planet.year],
                    [Moon, "Moons", String(planet.moons)],
                  ].map(([Icon, label, value]) => (
                    <div key={label} className="data-card">
                      <Icon size={15} className="text-cyan-300"/>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="mb-4 text-[10px] uppercase tracking-[.28em] text-white/35">Mission intelligence</h3>
                  <div className="grid gap-3">
                    {planet.facts.map((fact, i) => (
                      <motion.div key={fact} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: .12 + i * .07 }} className="flex gap-3 text-sm text-white/55">
                        <span className="font-mono text-cyan-300">0{i + 1}</span>
                        <span>{fact}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <button className="mt-8 flex items-center gap-2 rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-5 py-3 text-[10px] uppercase tracking-[.2em] text-cyan-100">
                  Archive record <ArrowUpRight size={14}/>
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
