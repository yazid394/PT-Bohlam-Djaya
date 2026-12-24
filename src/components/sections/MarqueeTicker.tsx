import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function MarqueeTicker({ dict }: Props) {
  const items = dict.marquee.items;
  const doubled = [...items, ...items];
  return (
    <section
      data-nav-theme="light"
      className="relative overflow-hidden bg-[#F4F8FB] py-5 sm:py-6"
      aria-label="Marquee"
    >
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="hairline absolute inset-x-0 bottom-0" />
      <div className="marquee-track items-center gap-6 px-6">
        {doubled.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-6">
            <span className="whitespace-nowrap font-mono text-[14px] font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
              {item}
            </span>
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#0EA5A4]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
