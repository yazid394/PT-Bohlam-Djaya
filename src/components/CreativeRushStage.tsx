"use client";

import { useEffect, useRef } from "react";
import { useLenisInstance } from "@/components/SmoothScrollProvider";

type Carry = "bulb" | "wireframe" | "coffee";
type Direction = 1 | -1;

type Character = {
  id: number;
  layer: "back" | "front";
  x: number;
  y: number;
  speed: number;
  baseSpeed: number;
  dir: Direction;
  scale: number;
  phase: number;
  bobPhase: number;
  accent: string;
  shirt: string;
  pants: string;
  skin: string;
  carry: Carry;
  bubble: string | null;
  bubbleUntil: number;
  bubbleCooldownUntil: number;
  jumpUntil: number;
  sparkCooldownUntil: number;
  lookAtCursor: number;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
};

const BUBBLES = [
  "Skor 99/100",
  "Mulai Rp799rb",
  "Direct to 3 Founders",
  "Maintenance aman!",
  "Deploy mulus",
];

const FRONT_COLORS = ["#2563EB", "#0F766E", "#0F172A", "#6366F1", "#FACC15"];
const CARRIES: Carry[] = ["bulb", "wireframe", "coffee"];

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function makeCharacter(id: number, layer: "back" | "front", width: number, height: number): Character {
  const front = layer === "front";
  const dir: Direction = front ? (Math.random() > 0.5 ? 1 : -1) : 1;
  const accent = front ? pick(FRONT_COLORS) : "#94A3B8";
  const shirt = front ? accent : "#CBD5E1";
  const pants = front ? (accent === "#0F172A" ? "#334155" : "#0F172A") : "#94A3B8";
  const baseSpeed = front ? rand(24, 40) : rand(12, 18);
  const scale = front ? rand(0.92, 1.02) : 0.74;
  const groundY = front ? height * 0.78 : height * 0.62;
  return {
    id,
    layer,
    x: rand(0, width),
    y: groundY + rand(-4, 4),
    speed: baseSpeed,
    baseSpeed,
    dir,
    scale,
    phase: rand(0, Math.PI * 2),
    bobPhase: rand(0, Math.PI * 2),
    accent,
    shirt,
    pants,
    skin: front ? pick(["#F2C9A0", "#E7B98C", "#D8A87A"]) : "#D1D5DB",
    carry: pick(CARRIES),
    bubble: null,
    bubbleUntil: 0,
    bubbleCooldownUntil: rand(0, 1500),
    jumpUntil: 0,
    sparkCooldownUntil: 0,
    lookAtCursor: 0,
  };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function CreativeRushStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { scrollMetricsRef } = useLenisInstance();

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let lastTime = 0;
    let isVisible = true;
    let tabVisible = !document.hidden;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pointer = { x: -9999, y: -9999, active: false };
    const characters: Character[] = [];
    const sparks: Spark[] = [];

    // Cached background layer (redrawn on resize only)
    let bgCanvas: HTMLCanvasElement | null = null;

    const buildBackground = () => {
      bgCanvas = document.createElement("canvas");
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      const b = bgCanvas.getContext("2d");
      if (!b) return;
      b.setTransform(dpr, 0, 0, dpr, 0, 0);

      // warm base
      b.fillStyle = "#FAF9F5";
      b.fillRect(0, 0, width, height);

      // dot grid
      b.fillStyle = "rgba(15,23,42,0.05)";
      const gap = 22;
      for (let y = 10; y < height; y += gap) {
        for (let x = 10; x < width; x += gap) {
          b.fillRect(x, y, 1.4, 1.4);
        }
      }

      // soft warm glow (static, cheap radial once)
      const glow = b.createRadialGradient(width * 0.78, height * 0.25, 10, width * 0.78, height * 0.25, width * 0.32);
      glow.addColorStop(0, "rgba(250,204,21,0.20)");
      glow.addColorStop(1, "rgba(250,204,21,0)");
      b.fillStyle = glow;
      b.fillRect(0, 0, width, height);

      const glow2 = b.createRadialGradient(width * 0.2, height * 0.2, 10, width * 0.2, height * 0.2, width * 0.24);
      glow2.addColorStop(0, "rgba(37,99,235,0.07)");
      glow2.addColorStop(1, "rgba(37,99,235,0)");
      b.fillStyle = glow2;
      b.fillRect(0, 0, width, height);

      // ground
      b.strokeStyle = "rgba(15,23,42,0.12)";
      b.lineWidth = 1.2;
      b.beginPath();
      b.moveTo(0, height * 0.82);
      b.lineTo(width, height * 0.82);
      b.stroke();
    };

    const resize = () => {
      const rect = frame.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(200, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBackground();
    };

    const initCharacters = () => {
      characters.length = 0;
      const small = width < 640;
      const backCount = small ? 2 : 4;
      const frontCount = small ? 3 : 5;
      for (let i = 0; i < backCount; i++) characters.push(makeCharacter(i, "back", width, height));
      for (let i = 0; i < frontCount; i++) characters.push(makeCharacter(100 + i, "front", width, height));
    };

    const spawnAhaSparks = (x: number, y: number) => {
      const count = 3 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + rand(-1.0, 1.0);
        const speed = rand(28, 70);
        const life = rand(0.35, 0.6);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed * rand(0.5, 1.0),
          vy: Math.sin(angle) * speed - rand(10, 30),
          life,
          maxLife: life,
          size: rand(2, 3.5),
        });
      }
    };

    const spawnMicroSpark = (x: number, y: number) => {
      for (let i = 0; i < 3; i++) {
        const angle = rand(0, Math.PI * 2);
        const speed = rand(10, 28);
        const life = rand(0.2, 0.35);
        sparks.push({
          x: x + rand(-3, 3),
          y: y + rand(-3, 3),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          size: rand(1.5, 2.4),
        });
      }
    };

    const drawBackground = () => {
      if (bgCanvas) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bgCanvas, 0, 0);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } else {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "#FAF9F5";
        ctx.fillRect(0, 0, width, height);
      }

      // cursor spotlight (simple, no gradient allocation per frame: use alpha circle)
      if (pointer.active) {
        ctx.fillStyle = "rgba(250,204,21,0.10)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 90, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(250,204,21,0.10)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 45, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawThoughtBubble = (c: Character, headX: number, headY: number, scale: number) => {
      if (!c.bubble) return;
      const text = c.bubble;
      ctx.save();
      ctx.font = `600 ${Math.max(10, 11 * scale)}px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif`;
      const padX = 10 * scale;
      const textW = ctx.measureText(text).width;
      const w = textW + padX * 2;
      const h = 26 * scale;
      const bx = headX - w / 2;
      const by = headY - 58 * scale;
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = 1.4;
      roundRect(ctx, bx, by, w, h, 10 * scale);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(headX - 5 * scale, by + h);
      ctx.lineTo(headX + 2 * scale, by + h + 7 * scale);
      ctx.lineTo(headX + 6 * scale, by + h);
      ctx.closePath();
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0F172A";
      ctx.textBaseline = "middle";
      ctx.fillText(text, bx + padX, by + h / 2 + 0.5);
      ctx.restore();
    };

    const drawCarry = (c: Character, handX: number, handY: number, s: number, t: number, glowBoost: number) => {
      void t;
      ctx.save();
      if (c.carry === "bulb") {
        ctx.strokeStyle = c.layer === "front" ? "#64748B" : "#A1A1AA";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(handX, handY - 2 * s);
        ctx.lineTo(handX, handY - 14 * s);
        ctx.stroke();
        // simple glow (no gradient)
        const glowR = (c.layer === "front" ? 10 : 7) * s * (1 + glowBoost * 0.4);
        ctx.fillStyle = `rgba(250,204,21,${0.18 + glowBoost * 0.18})`;
        ctx.beginPath();
        ctx.arc(handX, handY - 22 * s, glowR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FACC15";
        ctx.strokeStyle = "#D97706";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(handX, handY - 22 * s, 7 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#94A3B8";
        roundRect(ctx, handX - 3.5 * s, handY - 15 * s, 7 * s, 4 * s, 1.5 * s);
        ctx.fill();
      } else if (c.carry === "wireframe") {
        ctx.save();
        ctx.translate(handX, handY - 8 * s);
        ctx.rotate(-0.12 * c.dir);
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = c.layer === "front" ? "#0F172A" : "#94A3B8";
        ctx.lineWidth = 1.3;
        roundRect(ctx, -12 * s, -16 * s, 24 * s, 18 * s, 3 * s);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = c.layer === "front" ? "#2563EB" : "#94A3B8";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-7 * s, -10 * s);
        ctx.lineTo(-2 * s, -10 * s);
        ctx.moveTo(1 * s, -10 * s);
        ctx.lineTo(4 * s, -7 * s);
        ctx.moveTo(4 * s, -7 * s);
        ctx.lineTo(1 * s, -4 * s);
        ctx.stroke();
        ctx.fillStyle = c.layer === "front" ? "#E2E8F0" : "#E5E7EB";
        roundRect(ctx, -8 * s, -2 * s, 16 * s, 3 * s, 1 * s);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = c.layer === "front" ? "#FFFFFF" : "#E5E7EB";
        ctx.strokeStyle = c.layer === "front" ? "#0F172A" : "#94A3B8";
        ctx.lineWidth = 1.2;
        roundRect(ctx, handX - 5 * s, handY - 14 * s, 10 * s, 12 * s, 2 * s);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(handX + 6 * s, handY - 8 * s, 3 * s, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(100,116,139,0.45)";
        ctx.lineWidth = 1;
        for (let i = 0; i < 2; i++) {
          const sx = handX - 2 * s + i * 4 * s;
          const sy = handY - 16 * s;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(sx + 2 * s, sy - 4 * s, sx, sy - 8 * s);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawCharacter = (c: Character, t: number) => {
      const s = c.scale;
      const isFront = c.layer === "front";
      const alpha = isFront ? 1 : 0.45;
      const walk = Math.sin(t * c.baseSpeed * 0.11 + c.phase);
      const bob = Math.sin(t * c.baseSpeed * 0.22 + c.bobPhase) * 2 * s;
      const jumping = c.jumpUntil > performance.now();
      const jumpY = jumping ? -Math.sin(((c.jumpUntil - performance.now()) / 280) * Math.PI) * 14 * s : 0;
      const x = c.x;
      const y = c.y + bob + jumpY;
      const legSwing = walk * 6 * s;
      const armSwing = walk * 5 * s;
      const look = c.lookAtCursor;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.scale(c.dir, 1);

      // shadow
      ctx.fillStyle = "rgba(15,23,42,0.10)";
      ctx.beginPath();
      ctx.ellipse(0, 18 * s, 14 * s, 3.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // legs
      ctx.strokeStyle = c.pants;
      ctx.lineWidth = 3.2 * s;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-3 * s, 2 * s);
      ctx.lineTo(-3 * s + legSwing * 0.3, 16 * s);
      ctx.moveTo(3 * s, 2 * s);
      ctx.lineTo(3 * s - legSwing * 0.3, 16 * s);
      ctx.stroke();

      // shoes
      ctx.fillStyle = isFront ? "#1E293B" : "#94A3B8";
      roundRect(ctx, -7 * s + legSwing * 0.3, 14 * s, 7 * s, 3 * s, 1.5 * s);
      ctx.fill();
      roundRect(ctx, 0 * s - legSwing * 0.3, 14 * s, 7 * s, 3 * s, 1.5 * s);
      ctx.fill();

      // torso
      ctx.fillStyle = c.shirt;
      roundRect(ctx, -8 * s, -18 * s, 16 * s, 22 * s, 5 * s);
      ctx.fill();

      // arms
      ctx.strokeStyle = c.shirt;
      ctx.lineWidth = 2.8 * s;
      ctx.beginPath();
      ctx.moveTo(-7 * s, -12 * s);
      ctx.lineTo(-12 * s - armSwing * 0.3, -1 * s);
      ctx.moveTo(7 * s, -12 * s);
      ctx.lineTo(13 * s + armSwing * 0.2, -2 * s);
      ctx.stroke();

      // hands
      ctx.fillStyle = c.skin;
      ctx.beginPath();
      ctx.arc(-12 * s - armSwing * 0.3, -1 * s, 1.8 * s, 0, Math.PI * 2);
      ctx.arc(13 * s + armSwing * 0.2, -2 * s, 1.8 * s, 0, Math.PI * 2);
      ctx.fill();

      // neck + head
      ctx.fillStyle = c.skin;
      ctx.fillRect(-2.5 * s, -22 * s, 5 * s, 5 * s);
      ctx.beginPath();
      ctx.arc(0, -28 * s, 7.5 * s, 0, Math.PI * 2);
      ctx.fill();

      // hair
      ctx.fillStyle = isFront ? (c.accent === "#FACC15" ? "#0F172A" : c.accent) : "#94A3B8";
      ctx.beginPath();
      ctx.arc(0, -30 * s, 7.8 * s, Math.PI, Math.PI * 2);
      ctx.lineTo(7.8 * s, -28 * s);
      ctx.quadraticCurveTo(0, -24 * s, -7.8 * s, -28 * s);
      ctx.closePath();
      ctx.fill();

      const eyeShift = clamp(look, -1, 1) * 1.5 * s + 1.2 * s;
      ctx.fillStyle = "#0F172A";
      ctx.beginPath();
      ctx.arc(-1.8 * s + eyeShift, -28.5 * s, 0.8 * s, 0, Math.PI * 2);
      ctx.arc(2.2 * s + eyeShift, -28.5 * s, 0.8 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0.8 * s + eyeShift * 0.5, -26.2 * s, 1.8 * s, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();

      // carried item
      const handX = 13 * s + armSwing * 0.2;
      const handY = -2 * s;
      ctx.save();
      ctx.scale(c.dir, 1);
      const glowBoost = pointer.active ? clamp(1 - Math.hypot(pointer.x - c.x, pointer.y - c.y) / 180, 0, 1) : 0;
      drawCarry(c, handX * c.dir, handY, s, t, glowBoost);
      ctx.restore();

      if (jumping) {
        ctx.save();
        ctx.scale(c.dir, 1);
        ctx.font = `700 ${11 * s}px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif`;
        ctx.fillStyle = "#D97706";
        ctx.textAlign = "center";
        ctx.fillText("Aha!", 0, -46 * s);
        ctx.restore();
      }

      ctx.restore();

      const headWorldX = x + look * 2;
      const headWorldY = y - 30 * s;
      drawThoughtBubble(c, headWorldX, headWorldY, isFront ? 1 : 0.85);
    };

    const drawSparks = () => {
      for (const sp of sparks) {
        const a = clamp(sp.life / (sp.maxLife || 0.4), 0, 1);
        ctx.fillStyle = `rgba(250,204,21,${0.8 * a})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(251,191,36,${0.55 * a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sp.x - sp.size * 1.6, sp.y);
        ctx.lineTo(sp.x + sp.size * 1.6, sp.y);
        ctx.moveTo(sp.x, sp.y - sp.size * 1.6);
        ctx.lineTo(sp.x, sp.y + sp.size * 1.6);
        ctx.stroke();
      }
    };

    const update = (time: number) => {
      const dt = Math.min(0.032, (time - lastTime) / 1000 || 0.016);
      lastTime = time;
      const velocityRaw = scrollMetricsRef.current.velocity;
      const scrollBoost = 1 + clamp(Math.abs(velocityRaw) / 18, 0, 1) * 0.7;

      for (const c of characters) {
        const distToPointer = Math.hypot(pointer.x - c.x, pointer.y - c.y);
        const near = pointer.active && distToPointer < 140;
        const slowFactor = near ? 0.35 : 1;
        c.lookAtCursor = near ? clamp((pointer.x - c.x) / 120, -1, 1) : c.lookAtCursor * 0.9;

        c.speed = c.baseSpeed * slowFactor * (c.layer === "front" ? scrollBoost : 1 + (scrollBoost - 1) * 0.4);
        c.x += c.dir * c.speed * dt;

        const margin = 60;
        if (c.layer === "back") {
          if (c.x > width + margin) c.x = -margin;
        } else {
          if (c.x > width + margin) {
            c.x = width + margin;
            c.dir = -1;
          }
          if (c.x < -margin) {
            c.x = -margin;
            c.dir = 1;
          }
        }

        if (near && c.layer === "front" && time > c.bubbleCooldownUntil && !c.bubble) {
          c.bubble = pick(BUBBLES);
          c.bubbleUntil = time + 1700;
          c.bubbleCooldownUntil = time + 3200 + rand(0, 1200);
        }
        if (c.bubble && time > c.bubbleUntil) c.bubble = null;
      }

      const fronts = characters.filter((c) => c.layer === "front");
      for (let i = 0; i < fronts.length; i++) {
        for (let j = i + 1; j < fronts.length; j++) {
          const a = fronts[i];
          const b = fronts[j];
          if (a.dir === b.dir) continue;
          const dx = Math.abs(a.x - b.x);
          const dy = Math.abs(a.y - b.y);
          if (dx < 26 && dy < 30 && time > a.sparkCooldownUntil && time > b.sparkCooldownUntil) {
            spawnMicroSpark((a.x + b.x) / 2, (a.y + b.y) / 2 - 18);
            a.sparkCooldownUntil = time + 1000;
            b.sparkCooldownUntil = time + 1000;
          }
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life -= dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 40 * dt;
        sp.vx *= 0.98;
        if (sp.life <= 0) sparks.splice(i, 1);
      }
    };

    const render = (time: number) => {
      drawBackground();
      for (const c of characters.filter((ch) => ch.layer === "back")) drawCharacter(c, time / 1000);
      for (const c of characters.filter((ch) => ch.layer === "front")) drawCharacter(c, time / 1000);
      drawSparks();
    };

    const loop = (time: number) => {
      if (!isVisible || !tabVisible) {
        rafId = null;
        return;
      }
      update(time);
      render(time);
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion) return;
      if (rafId !== null) return;
      if (!isVisible || !tabVisible) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const renderStatic = () => {
      resize();
      initCharacters();
      render(1200);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const candidates = [...characters].filter((c) => c.layer === "front").reverse();
      for (const c of candidates) {
        const dx = Math.abs(x - c.x);
        const dy = Math.abs(y - (c.y - 10 * c.scale));
        if (dx < 22 * c.scale && dy < 34 * c.scale) {
          c.jumpUntil = performance.now() + 280;
          spawnAhaSparks(c.x, c.y - 42 * c.scale);
          c.bubble = "Aha!";
          c.bubbleUntil = performance.now() + 900;
          c.bubbleCooldownUntil = performance.now() + 1800;
          return;
        }
      }
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible && isVisible) startLoop();
      else stopLoop();
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((en) => en.isIntersecting);
        if (isVisible && tabVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.15 }
    );

    const onResize = () => {
      const wasReduced = reducedMotion;
      reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      resize();
      initCharacters();
      if (reducedMotion) {
        stopLoop();
        render(1200);
      } else if (wasReduced) {
        render(performance.now());
        startLoop();
      } else {
        render(performance.now());
      }
    };

    resize();
    initCharacters();
    render(0);

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    io.observe(frame);

    if (reducedMotion) {
      renderStatic();
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, [scrollMetricsRef]);

  return (
    <div className="relative">
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-3xl border-2 border-[#0F172A] bg-[#FAF9F5] shadow-[6px_6px_0px_#0F172A]"
        style={{ minHeight: 240 }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(250,204,21,0.12),transparent_38%),radial-gradient(circle_at_20%_15%,rgba(37,99,235,0.06),transparent_30%)]" />
        <canvas
          ref={canvasRef}
          className="relative block h-[240px] w-full touch-pan-y sm:h-[290px] lg:h-[310px]"
          aria-label="Animasi tim studio PT Bohlam Djaya yang sedang berkolaborasi"
          role="img"
        />

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2 sm:left-4 sm:top-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/10 bg-white/90 px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#0F172A] shadow-sm sm:px-3 sm:text-[10px]">
            <span className="inline-block h-[2px] w-4 rounded-full bg-[#0F766E]" />
            Live Studio Energy
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 left-3 flex justify-end sm:left-auto sm:bottom-4 sm:right-4">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/15 bg-[#EFF6FF]/95 px-2.5 py-1.5 font-mono text-[9px] font-semibold tracking-[0.02em] text-[#1D4ED8] shadow-sm sm:px-3 sm:text-[10px]">
            Klik karakter untuk interaksi ✨
          </span>
        </div>
        <div className="pointer-events-none absolute right-3 top-3 hidden sm:block">
          <span className="inline-flex items-center rounded-full border border-[#0F766E]/15 bg-[#F0FDFA]/95 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.02em] text-[#0F766E] shadow-sm">
            Scroll = makin rame
          </span>
        </div>
      </div>
    </div>
  );
}
