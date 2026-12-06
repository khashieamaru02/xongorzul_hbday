import { useEffect, useRef } from "react";

/** Floating silver star-dust. `burst` increments trigger a radial burst. */
export default function Particles({ burst = 0, count = 90 }: { burst?: number; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef(burst);
  burstRef.current = burst;

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, lastBurst = burstRef.current;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);
    const n = innerWidth < 600 ? Math.round(count * 0.6) : count;
    const ps = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.15, vy: -Math.random() * 0.25 - 0.03,
      a: Math.random() * 0.6 + 0.2, t: Math.random() * 6,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (burstRef.current !== lastBurst) {
        lastBurst = burstRef.current;
        ps.forEach((p) => {
          const ang = Math.atan2(p.y - h / 2, p.x - w / 2);
          p.vx = Math.cos(ang) * (Math.random() * 6 + 2); p.vy = Math.sin(ang) * (Math.random() * 6 + 2);
        });
      }
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy; p.t += 0.02;
        p.vx *= 0.985; p.vy = p.vy * 0.985 - 0.001;
        if (Math.abs(p.vx) < 0.15) p.vx = (Math.random() - 0.5) * 0.15;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        if (p.x < -5) p.x = w + 5; if (p.x > w + 5) p.x = -5;
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.t));
        ctx.fillStyle = "#B8B8C2";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, [count]);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
