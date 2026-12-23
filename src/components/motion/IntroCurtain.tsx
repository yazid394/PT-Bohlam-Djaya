"use client";

import { useEffect, useState } from "react";

export function IntroCurtain() {
  const [show, setShow] = useState(true);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShow(false);
      setGone(true);
      return;
    }
    const t1 = window.setTimeout(() => setShow(false), 900);
    const t2 = window.setTimeout(() => setGone(true), 1600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] bg-midnight"
      style={{
        transform: show ? "translateY(0%)" : "translateY(-100%)",
        transition: "transform 900ms cubic-bezier(0.76,0,0.24,1)",
      }}
    >
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-teal/10 to-transparent" />
    </div>
  );
}
