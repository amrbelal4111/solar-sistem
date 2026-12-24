export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#02030a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(36,73,255,.16),transparent_34%),radial-gradient(circle_at_10%_80%,rgba(166,55,255,.10),transparent_30%),linear-gradient(#02030a,#05081a_60%,#02030a)]" />
      <div className="noise absolute inset-0 opacity-[0.055]" />
      <div className="grid-floor absolute inset-x-[-20%] bottom-[-26%] h-[55%] opacity-30" />
      <div className="absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />
      <div className="absolute right-[8%] top-[12%] h-80 w-80 rounded-full bg-violet-600/5 blur-[120px]" />
    </div>
  );
}
