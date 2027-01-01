"use client";

import { useEffect, useRef } from "react";
import styles from "./LightField.module.css";

type Beam = { x: number; width: number; angle: number; speed: number; phase: number; alpha: number };
type Mote = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number };

/**
 * A generated, monochrome "film" for dark openings: light falling in slow beams through darkness,
 * with dust drifting in it. Original artwork drawn on a canvas (no stock footage, no download).
 * Rendered at half resolution (it is soft anyway), paused off-screen and in background tabs,
 * and drawn once as a still for visitors who prefer reduced motion.
 */
export function LightField({ intensity = 1 }: { intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = 0.5;
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    let t0 = performance.now();

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const beams: Beam[] = Array.from({ length: 5 }, (_, i) => ({
      x: 0.08 + i * 0.2 + rand(-0.04, 0.04),
      width: rand(0.08, 0.2),
      angle: rand(0.22, 0.34),
      speed: rand(0.04, 0.09),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.05, 0.11) * intensity,
    }));
    let motes: Mote[] = [];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width * scale));
      h = Math.max(1, Math.round(r.height * scale));
      canvas.width = w;
      canvas.height = h;
      const count = Math.round((r.width * r.height) / 9000);
      motes = Array.from({ length: Math.min(160, count) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: rand(0.3, 1.3),
        vy: rand(-0.12, -0.03),
        vx: rand(-0.05, 0.05),
        a: rand(0.15, 0.6) * intensity,
        tw: rand(0, Math.PI * 2),
      }));
    };

    const draw = (time: number) => {
      const t = (time - t0) / 1000;
      ctx.clearRect(0, 0, w, h);

      // Breathing glow at the top, where the light comes from.
      const g = ctx.createRadialGradient(w * 0.32, -h * 0.1, 0, w * 0.32, -h * 0.1, h * 1.1);
      g.addColorStop(0, `rgba(255,255,255,${0.13 * intensity + Math.sin(t * 0.3) * 0.015})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Beams: long soft parallelograms, slowly swaying and breathing.
      ctx.globalCompositeOperation = "lighter";
      for (const b of beams) {
        const sway = Math.sin(t * b.speed + b.phase) * 0.04;
        const x = (b.x + sway) * w;
        const bw = b.width * w;
        const skew = Math.tan(b.angle) * h;
        const a = b.alpha * (0.7 + 0.3 * Math.sin(t * b.speed * 2 + b.phase));
        const lg = ctx.createLinearGradient(0, 0, 0, h);
        lg.addColorStop(0, `rgba(255,255,255,${a})`);
        lg.addColorStop(0.7, `rgba(255,255,255,${a * 0.25})`);
        lg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + bw, 0);
        ctx.lineTo(x + bw + skew, h);
        ctx.lineTo(x + skew - bw * 0.6, h);
        ctx.closePath();
        ctx.fill();
      }

      // Dust in the light.
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -2) {
          m.y = h + 2;
          m.x = Math.random() * w;
        }
        if (m.x < -2) m.x = w + 2;
        if (m.x > w + 2) m.x = -2;
        const a = m.a * (0.55 + 0.45 * Math.sin(t * 1.3 + m.tw));
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (time: number) => {
      frame = 0;
      draw(time);
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!frame && !reduce) frame = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) draw(t0 + 4000);
    else start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(t0 + 4000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) {
        t0 = t0 || performance.now();
        start();
      }
    });
    io.observe(canvas);
    const onVis = () => !document.hidden && visible && start();
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [intensity]);

  return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;
}
