const ITEMS = [
  "WEBSITE MODERN",
  "MAINTENANCE RUTIN",
  "DIRECT TO 3 FOUNDERS",
  "MULAI RP799.000",
  "TANPA BIROKRASI RIBET",
];

function MarqueeRow() {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8" aria-hidden="true">
      {ITEMS.map((item, i) => (
        <span key={`${item}-${i}`} className="inline-flex items-center gap-6 whitespace-nowrap sm:gap-8">
          <span className="text-[12px] font-semibold tracking-[0.12em] text-[#0F172A] sm:text-[13px]">
            {item}
          </span>
          <span className="inline-block h-[2px] w-4 rounded-full bg-[#0F172A]/25" />
        </span>
      ))}
    </div>
  );
}

export function VelocityMarquee() {
  return (
    <section
      aria-label="Sorotan layanan PT Bohlam Djaya"
      className="relative overflow-hidden border-y-[1.5px] border-[#0F172A] bg-[#FEF9E7] font-mono"
    >
      <div className="py-4 sm:py-5">
        <div className="marquee-track will-change-transform">
          <MarqueeRow />
          <MarqueeRow />
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>
    </section>
  );
}
