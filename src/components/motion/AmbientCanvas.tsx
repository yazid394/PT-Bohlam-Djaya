"use client";

import { useEffect, useRef } from "react";

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let t = 0;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.03;
      pointer.y += (pointer.ty - pointer.y) * 0.03;

      // soft ambient glow
      const g = ctx.createRadialGradient(
        width * (0.65 + pointer.x * 0.1),
        height * (0.35 + pointer.y * 0.1),
        20,
        width * 0.6,
        height * 0.4,
        width * 0.7
      );
      g.addColorStop(0, "rgba(56,189,248,0.12)");
      g.addColorStop(0.5, "rgba(14,165,164,0.08)");
      g.addColorStop(1, "rgba(10,25,47,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      const lines = 5;
      for (let i = 0; i < lines; i++) {
        const baseY = height * (0.28 + i * 0.13);
        const amp = height * (0.05 + i * 0.012);
        const freq = 0.0016 + i * 0.00025;
        const speed = 0.004 + i * 0.0008;
        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += 16) {
          const influence = (pointer.x - 0.5) * 40 + (pointer.y - 0.5) * 20;
          const y =
            baseY +
            Math.sin(x * freq + t * speed + i) * amp +
            Math.sin(x * freq * 0.6 - t * speed * 0.8) * amp * 0.45 +
            influence * (i - 2) * 0.06;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.1 - i * 0.012;
        ctx.strokeStyle = i % 2 === 0 ? `rgba(56,189,248,${alpha})` : `rgba(14,165,164,${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      t += 1;
      raf = window.requestAnimationFrame(draw);
    };

    resize();
    if (reduce) {
      // draw a single static frame
      ctx.clearRect(0, 0, width, height);
      const g = ctx.createRadialGradient(width * 0.7, height * 0.35, 20, width * 0.6, height * 0.4, width * 0.7);
      g.addColorStop(0, "rgba(56,189,248,0.10)");
      g.addColorStop(1, "rgba(10,25,47,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const baseY = height * (0.32 + i * 0.14);
        for (let x = -20; x <= width + 20; x += 16) {
          const y = baseY + Math.sin(x * (0.0018 + i * 0.0002) + i) * height * 0.04;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 2 === 0 ? "rgba(56,189,248,0.10)" : "rgba(14,165,164,0.08)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      return;
    }

    raf = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
