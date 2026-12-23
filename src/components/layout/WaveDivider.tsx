type WaveDividerProps = {
  from: "dark" | "light";
  to: "dark" | "light";
  className?: string;
};

export function WaveDivider({ from, to, className }: WaveDividerProps) {
  // The wave fill should match the "to" section color, placed at the boundary.
  const fill = to === "dark" ? "#0A192F" : "#F4F8FB";
  const bg = from === "dark" ? "#0A192F" : "#F4F8FB";
  const accent = to === "dark" ? "rgba(56,189,248,0.18)" : "rgba(14,165,164,0.12)";

  return (
    <div className={className} style={{ backgroundColor: bg }} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-[64px] w-full sm:h-[90px] md:h-[120px]">
        <path
          d="M0,64 C120,96 240,112 360,96 C480,80 600,16 720,24 C840,32 960,96 1080,104 C1200,112 1320,80 1440,56 L1440,120 L0,120 Z"
          fill={fill}
        />
        <path
          d="M0,86 C140,110 260,118 390,102 C520,86 620,44 740,50 C860,56 980,108 1100,112 C1220,116 1340,96 1440,78"
          fill="none"
          stroke={accent}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
