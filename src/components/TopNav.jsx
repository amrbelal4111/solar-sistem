import { motion } from "motion/react";
import { Menu, Pause, Play, Search, X } from "lucide-react";
import { useState } from "react";

export default function TopNav({ paused, setPaused, onSearch, activeSection, setActiveSection }) {
  const [open, setOpen] = useState(false);
  const items = ["Explorer", "Atlas", "Compare"];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 shadow-2xl backdrop-blur-2xl">
        <button onClick={() => setActiveSection("Explorer")} className="group flex items-center gap-3">
          <div className="relative grid h-9 w-9 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10">
            <div className="h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_22px_#67e8f9]" />
            <div className="absolute h-6 w-6 rounded-full border border-cyan-200/40" />
          </div>
          <div className="text-left">
            <div className="font-display text-sm font-semibold tracking-[.26em]">ORBITA</div>
            <div className="text-[8px] uppercase tracking-[.38em] text-white/35">Solar Intelligence</div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 rounded-xl border border-white/5 bg-white/[.025] p-1 md:flex">
          {items.map((item) => (
            <button
              key={item}
              onClick={() => setActiveSection(item)}
              className={`rounded-lg px-5 py-2 text-[11px] uppercase tracking-[.18em] transition ${
                activeSection === item ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={onSearch} className="icon-button" aria-label="Search planets"><Search size={17} /></button>
          <button onClick={() => setPaused((v) => !v)} className="icon-button" aria-label="Pause animation">
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
          <button onClick={() => setOpen((v) => !v)} className="icon-button md:hidden" aria-label="Menu">
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-[1600px] rounded-2xl border border-white/10 bg-black/80 p-3 backdrop-blur-2xl md:hidden"
        >
          {items.map((item) => (
            <button
              key={item}
              onClick={() => { setActiveSection(item); setOpen(false); }}
              className="block w-full rounded-xl px-4 py-3 text-left text-xs uppercase tracking-[.2em] text-white/60 hover:bg-white/5"
            >
              {item}
            </button>
          ))}
        </motion.div>
      )}
    </header>
  );
}
