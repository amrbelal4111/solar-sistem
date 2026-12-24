import { motion } from "motion/react";
import { Compass, Gauge, Orbit, Radio } from "lucide-react";

export function Hud({ paused, speed, setSpeed }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="pointer-events-none fixed left-5 top-24 z-30 hidden flex-col gap-3 xl:flex"
      >
        {[
          [Radio, "LIVE SYSTEM"],
          [Orbit, paused ? "ORBIT PAUSED" : "ORBIT ACTIVE"],
          [Compass, "SOL / 001"],
        ].map(([Icon, text]) => (
          <div key={text} className="hud-chip">
            <Icon size={14} />
            <span>{text}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed right-5 top-24 z-30 hidden w-44 rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-xl xl:block"
      >
        <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[.24em] text-white/45">
          <Gauge size={14} />
          Time velocity
        </div>
        <input
          aria-label="Orbital speed"
          type="range"
          min="0.2"
          max="3"
          step="0.1"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full accent-cyan-300"
        />
        <div className="mt-2 font-mono text-xs text-cyan-200">{speed.toFixed(1)}× REALTIME</div>
      </motion.div>
    </>
  );
}
