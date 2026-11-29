"use client";

import { useEffect, useRef } from "react";

const GAP = 26;
const RADIUS = 160;

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let mx = -999;
    let my = -999;
    let tx = -999;
    let ty = -999;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          const dx = x - mx;
          const dy = y - my;
          const d = Math.hypot(dx, dy);
          let alpha = 0.09;
          let px = x;
          let py = y;
          let size = 1;
          if (d < RADIUS) {
            const k = 1 - d / RADIUS;
            const e = k * k;
            alpha += e * 0.55;
            size += e * 0.9;
            px += (dx / (d || 1)) * e * 6;
            py += (dy / (d || 1)) * e * 6;
          }
          const fade = Math.max(0, 1 - (y / height) * 0.6);
          const rgb = d < RADIUS ? "159,184,160" : "237,237,237";
          ctx.fillStyle = `rgba(${rgb},${alpha * fade})`;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const loop = () => {
      mx += (tx - mx) * 0.15;
      my += (ty - my) * 0.15;
      draw();
      frame = Math.abs(tx - mx) + Math.abs(ty - my) > 0.5 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (mx < -900) {
        mx = tx;
        my = ty;
      }
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onLeave = () => {
      tx = ty = mx = my = -999;
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("pointerleave", onLeave);
    if (!reduceMotion) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
