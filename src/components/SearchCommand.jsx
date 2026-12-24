import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { celestialBodies } from "../data/planets";

export default function SearchCommand({ open, setOpen, onSelect }) {
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!open) setQuery("");
    const handler = (e) => {
      if (e.key === "Escape") setOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, setOpen]);

  const filtered = useMemo(
    () => celestialBodies.filter((p) => `${p.name} ${p.type}`.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-start bg-black/70 px-4 pt-[12vh] backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)}>
          <motion.div
            initial={{ opacity: 0, y: -20, scale: .98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: .98 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-[#080b17]/95 shadow-[0_30px_100px_rgba(0,0,0,.7)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 p-5">
              <Search className="text-cyan-300" size={20} />
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search celestial database..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"/>
              <button onClick={() => setOpen(false)} className="text-white/30 hover:text-white"><X size={18}/></button>
            </div>
            <div className="max-h-[55vh] overflow-auto p-2">
              {filtered.map((planet) => (
                <button key={planet.id} onClick={() => { onSelect(planet); setOpen(false); }}
                  className="flex w-full items-center gap-4 rounded-2xl p-3 text-left hover:bg-white/5">
                  <span className="h-10 w-10 rounded-full shadow-[inset_-8px_-8px_12px_rgba(0,0,0,.35)]" style={{ background: planet.color }} />
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{planet.name}</span>
                    <span className="block text-[10px] uppercase tracking-[.2em] text-white/30">{planet.type}</span>
                  </span>
                  <span className="font-mono text-[10px] text-cyan-200/50">OPEN ↗</span>
                </button>
              ))}
              {!filtered.length && <div className="p-8 text-center text-sm text-white/30">No celestial body found.</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
