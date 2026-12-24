import { motion } from "motion/react";
import { ChevronDown, MousePointer2, Rotate3D } from "lucide-react";
import SolarScene from "./SolarScene";

export default function Explorer({ paused, speed, onSelect, goAtlas }) {
  return (
    <main className="relative h-screen min-h-[680px] overflow-hidden">
      <SolarScene paused={paused} speed={speed} onSelect={onSelect} />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(2,3,10,.78)_0%,transparent_42%,transparent_74%,rgba(2,3,10,.18)_100%)]" />

      <section className="pointer-events-none relative z-10 flex h-full items-center px-6 pt-16 md:px-12 lg:px-[7vw]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .9, ease: [0.16, 1, 0.3, 1] }} className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[.34em] text-cyan-200/70">
            <span className="h-px w-14 bg-cyan-300/60" />
            Interplanetary archive / 01
          </div>
          <h1 className="font-display text-[clamp(3.8rem,9vw,9rem)] font-semibold uppercase leading-[.78] tracking-[-.055em]">
            Beyond
            <span className="text-stroke block text-transparent">Earth</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-7 text-white/52 md:text-base">
            Navigate an interactive, living model of our cosmic neighborhood. Drag to orbit, scroll to travel and select any world to decrypt its data.
          </p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <button onClick={goAtlas} className="primary-button">
              Start expedition <span>↗</span>
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.025] px-4 py-3 text-[10px] uppercase tracking-[.18em] text-white/40">
              <MousePointer2 size={15}/> Select a planet
            </div>
          </div>
        </motion.div>
      </section>

      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-5 text-[9px] uppercase tracking-[.22em] text-white/30 md:flex">
        <span className="flex items-center gap-2"><Rotate3D size={15}/> Drag to orbit</span>
        <span className="h-1 w-1 rounded-full bg-cyan-300"/>
        <span>Scroll to zoom</span>
      </div>

      <button onClick={goAtlas} className="absolute bottom-7 right-7 z-10 hidden animate-bounce rounded-full border border-white/10 p-3 text-white/35 hover:text-white lg:block">
        <ChevronDown size={18}/>
      </button>
    </main>
  );
}
