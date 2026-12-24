import { useEffect, useRef, useState } from "react";
import Background from "./components/Background";
import Explorer from "./components/Explorer";
import Atlas from "./components/Atlas";
import Compare from "./components/Compare";
import TopNav from "./components/TopNav";
import PlanetModal from "./components/PlanetModal";
import SearchCommand from "./components/SearchCommand";
import { Hud } from "./components/Hud";

export default function App() {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [selected, setSelected] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Explorer");
  const atlasRef = useRef(null);
  const compareRef = useRef(null);

  useEffect(() => {
    if (activeSection === "Explorer") window.scrollTo({ top: 0, behavior: "smooth" });
    if (activeSection === "Atlas") atlasRef.current?.scrollIntoView({ behavior: "smooth" });
    if (activeSection === "Compare") compareRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSection]);

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <Background />
      <TopNav paused={paused} setPaused={setPaused} onSearch={() => setSearchOpen(true)}
        activeSection={activeSection} setActiveSection={setActiveSection}/>
      <Hud paused={paused} speed={speed} setSpeed={setSpeed}/>
      <Explorer paused={paused} speed={speed} onSelect={setSelected} goAtlas={() => setActiveSection("Atlas")}/>
      <div ref={atlasRef}><Atlas onSelect={setSelected}/></div>
      <div ref={compareRef}><Compare onSelect={setSelected}/></div>
      <footer className="border-t border-white/10 px-6 py-10 text-center font-mono text-[9px] uppercase tracking-[.28em] text-white/25">
        ORBITA // Interactive Solar System Intelligence // 2026
      </footer>
      <PlanetModal planet={selected} onClose={() => setSelected(null)}/>
      <SearchCommand open={searchOpen} setOpen={setSearchOpen} onSelect={setSelected}/>
    </div>
  );
}
