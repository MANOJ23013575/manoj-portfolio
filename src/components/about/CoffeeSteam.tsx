import { useEffect, useRef } from 'react';

interface SteamPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  age: number;
  maxAge: number;
  phase: number;
}

interface CoffeeSteamProps {
  isDark: boolean;
  isActive: boolean;
}

export function CoffeeSteam({ isDark, isActive }: CoffeeSteamProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 180;
    const height = 260;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!isActive) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    const puffs: SteamPuff[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let spawnAccumulator = 0;

    const spawnPuff = () => {
      puffs.push({
        x: width * 0.5 + (Math.random() - 0.5) * 20,
        y: height - 12,
        vx: (Math.random() - 0.38) * 6,
        vy: -(24 + Math.random() * 14),
        radius: 6 + Math.random() * 6,
        age: 0,
        maxAge: 2.8 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      });
    };

    for (let i = 0; i < 10; i++) {
      spawnPuff();
      puffs[i].age = (i / 10) * puffs[i].maxAge;
      puffs[i].y = height - 12 + puffs[i].vy * puffs[i].age;
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      spawnAccumulator += dt;
      while (spawnAccumulator >= 0.19 && puffs.length < 22) {
        spawnAccumulator -= 0.19;
        spawnPuff();
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.age += dt;
        if (p.age >= p.maxAge) {
          puffs.splice(i, 1);
          continue;
        }

        const life = p.age / p.maxAge;
        const sway = Math.sin(now * 0.0018 + p.phase + life * 4.5) * 9 * dt;
        p.x += p.vx * dt + sway;
        p.y += p.vy * dt;

        const r = p.radius + life * 24;
        const alpha =
          Math.sin(Math.min(life / 0.18, 1) * (Math.PI / 2)) *
          Math.pow(1 - life, 1.35) *
          (isDark ? 0.44 : 0.42);

        const grad = ctx.createRadialGradient(p.x, p.y, r * 0.1, p.x, p.y, r);
        if (isDark) {
          grad.addColorStop(0, `rgba(255, 232, 194, ${alpha})`);
          grad.addColorStop(0.55, `rgba(248, 235, 221, ${alpha * 0.6})`);
          grad.addColorStop(1, 'rgba(248, 235, 221, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.55, `rgba(248, 240, 230, ${alpha * 0.6})`);
          grad.addColorStop(1, 'rgba(248, 235, 221, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDark, isActive]);

  return (
    <canvas
      ref={canvasRef}
      className="workspace-coffee-steam"
      aria-hidden="true"
    />
  );
}
