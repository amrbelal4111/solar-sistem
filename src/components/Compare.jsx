import { useState } from "react";
import { motion } from "motion/react";
import { planets } from "../data/planets";

export default function Compare({ onSelect }) {
  const [a, setA] = useState(planets[2]);
  const [b, setB] = useState(planets[4]);
  const rows = [
    ["Type", a.type, b.type],
    ["Diameter", a.diameter, b.diameter],
    ["Gravity", a.gravity, b.gravity],
    ["Average temperature", a.temperature, b.temperature],
    ["Length of day", a.day, b.day],
    ["Length of year", a.year, b.year],
    ["Known moons", a.moons, b.moons],
    ["Solar distance", a.distanceText, b.distanceText],
  ];

  return (
    <section className="relative min-h-screen px-5 pb-24 pt-32 md:px-10 lg:px-[7vw]">
      <div className="mx-auto max-w-6xl">
        <div className="eyebrow">Analysis matrix / 03</div>
        <h2 className="section-title">Compare the<br/><span>uncomparable.</span></h2>

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.025] backdrop-blur-xl">
          <div className="grid grid-cols-[.8fr_1fr_1fr] border-b border-white/10">
            <div className="p-4 md:p-7 text-[10px] uppercase tracking-[.2em] text-white/25">Metric</div>
            {[a, b].map((p, index) => (
              <div key={index} className="border-l border-white/10 p-4 md:p-7">
                <select value={p.id} onChange={(e) => (index === 0 ? setA : setB)(planets.find(x => x.id === e.target.value))}
                  className="w-full bg-transparent font-display text-xl uppercase outline-none md:text-3xl">
                  {planets.map((planet) => <option key={planet.id} value={planet.id} className="bg-[#080b17]">{planet.name}</option>)}
                </select>
                <motion.button key={p.id} onClick={() => onSelect(p)} initial={{ scale: .85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="mt-6 block h-20 w-20 rounded-full shadow-[inset_-18px_-14px_24px_rgba(0,0,0,.45),0_0_35px_rgba(255,255,255,.08)] md:h-28 md:w-28"
                  style={{ background: `radial-gradient(circle at 30% 25%, ${p.color}, ${p.secondary || p.color})` }}/>
              </div>
            ))}
          </div>
          {rows.map(([label, av, bv]) => (
            <div key={label} className="grid grid-cols-[.8fr_1fr_1fr] border-b border-white/[.06] last:border-0">
              <div className="p-4 text-[10px] uppercase tracking-[.15em] text-white/30 md:p-6">{label}</div>
              <div className="border-l border-white/[.06] p-4 font-mono text-xs text-white/70 md:p-6">{av}</div>
              <div className="border-l border-white/[.06] p-4 font-mono text-xs text-white/70 md:p-6">{bv}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
