import { motion } from "motion/react";
import { ArrowUpRight, Orbit } from "lucide-react";
import { celestialBodies } from "../data/planets";

export default function Atlas({ onSelect }) {
  return (
    <section className="relative min-h-screen px-5 pb-24 pt-32 md:px-10 lg:px-[7vw]">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">Celestial atlas / 02</div>
            <h2 className="section-title">Nine worlds.<br/><span>Infinite questions.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/45">
            A structured intelligence layer for every major body at the center of our planetary system.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {celestialBodies.map((planet, i) => (
            <motion.button key={planet.id} onClick={() => onSelect(planet)}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }} transition={{ delay: (i % 3) * .08 }}
              className="planet-card group text-left">
              <div className="planet-card-glow" style={{ background: planet.color }}/>
              <div className="relative z-10 flex items-start justify-between">
                <span className="font-mono text-[10px] text-white/25">{String(i).padStart(2,"0")}</span>
                <ArrowUpRight size={16} className="text-white/25 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-200"/>
              </div>
              <div className="relative z-10 my-8 grid place-items-center">
                <div className="card-orb" style={{ "--planet": planet.color, "--planet2": planet.secondary || planet.accent || "#f97316",
                  width: `${70 + Math.min(planet.radius, 2) * 35}px`, height: `${70 + Math.min(planet.radius, 2) * 35}px` }}>
                  {planet.rings && <span className="card-ring"/>}
                </div>
              </div>
              <div className="relative z-10">
                <div className="mb-2 flex items-center gap-2 text-[9px] uppercase tracking-[.24em] text-cyan-200/45">
                  <Orbit size={12}/>{planet.type}
                </div>
                <h3 className="font-display text-3xl font-semibold uppercase">{planet.name}</h3>
                <p className="mt-2 text-xs text-white/35">{planet.subtitle}</p>
                <div className="mt-5 flex gap-5 border-t border-white/8 pt-4 font-mono text-[9px] uppercase tracking-[.14em] text-white/25">
                  <span>{planet.temperature}</span><span>{planet.moons} moons</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
