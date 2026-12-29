'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface Ripple {
  x: number;
  y: number;
  startTime: number;
  strength: number;
}

interface GridRiseProps {
  className?: string;
  tileSize?: number;
  gap?: number;
  maxRise?: number;
  hoverRadius?: number;
}

/**
 * Custom GridRise component:
 * A responsive field of 2.5D tiles that rise, illuminate, and ripple outward
 * under the cursor, tuned to TecSolvr's dark-violet & coral-peach palette.
 */
export function GridRise({
  className,
  tileSize = 46,
  gap = 6,
  maxRise = 14,
  hoverRadius = 185,
}: GridRiseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let cols = 0;
    let rows = 0;
    let elevations: Float32Array = new Float32Array(0);
    let velocities: Float32Array = new Float32Array(0);

    const pointer = { x: -9999, y: -9999, active: false };
    const ripples: Ripple[] = [];
    let lastRippleTime = 0;

    const step = tileSize + gap;

    const setupGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / step) + 1;
      rows = Math.ceil(height / step) + 1;
      const total = cols * rows;
      elevations = new Float32Array(total);
      velocities = new Float32Array(total);
    };

    setupGrid();
    window.addEventListener('resize', setupGrid);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;

        const now = performance.now();
        if (now - lastRippleTime > 120) {
          ripples.push({ x, y, startTime: now, strength: 0.55 });
          lastRippleTime = now;
        }
      } else {
        pointer.active = false;
      }
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripples.push({ x, y, startTime: performance.now(), strength: 1.0 });
      }
    };

    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    const drawRoundedRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };

    const render = (now: number) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      ctx.clearRect(0, 0, width, height);

      // Prune expired ripples
      while (ripples.length > 0 && now - ripples[0].startTime > 1100) {
        ripples.shift();
      }

      const isDark = document.documentElement.classList.contains('dark');
      const ambientPhase = now * 0.0012;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const baseX = c * step;
          const baseY = r * step;
          const cx = baseX + tileSize * 0.5;
          const cy = baseY + tileSize * 0.5;

          // Subtle ambient wave
          let target =
            (Math.sin(c * 0.45 + ambientPhase) +
              Math.cos(r * 0.45 - ambientPhase * 0.8)) *
            0.08;

          // Cursor proximity rise
          if (pointer.active) {
            const dist = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (dist < hoverRadius) {
              const falloff = 1 - dist / hoverRadius;
              target += Math.pow(falloff, 1.65);
            }
          }

          // Expanding ripple waves
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const elapsed = (now - rp.startTime) / 1000;
            const waveRadius = elapsed * 290;
            const dist = Math.hypot(cx - rp.x, cy - rp.y);
            const band = Math.abs(dist - waveRadius);
            if (band < 55) {
              const wave = (1 - band / 55) * Math.max(0, 1 - elapsed / 1.1);
              target += wave * rp.strength * 0.7;
            }
          }

          target = Math.max(0, Math.min(1.25, target));

          // Spring physics for smooth rise & settle
          const stiffness = 0.16;
          const damping = 0.74;
          const force = (target - elevations[idx]) * stiffness;
          velocities[idx] = (velocities[idx] + force) * damping;
          elevations[idx] += velocities[idx];

          const elev = Math.max(0, elevations[idx]);
          const risePx = elev * maxRise;
          const drawY = baseY - risePx;

          // 3D extruded depth shadow when tile rises
          if (risePx > 0.6) {
            drawRoundedRect(baseX, drawY + 3, tileSize, tileSize + risePx * 0.45, 9);
            ctx.fillStyle = isDark
              ? `rgba(76, 29, 149, ${Math.min(0.42, elev * 0.35)})`
              : `rgba(109, 40, 217, ${Math.min(0.22, elev * 0.18)})`;
            ctx.fill();
          }

          // Tile top face
          drawRoundedRect(baseX, drawY, tileSize, tileSize, 9);

          if (isDark) {
            const alphaFill = 0.22 + Math.min(0.45, elev * 0.35);
            ctx.fillStyle = `rgba(17, 9, 34, ${alphaFill})`;
          } else {
            const alphaFill = 0.52 + Math.min(0.42, elev * 0.35);
            ctx.fillStyle = `rgba(255, 255, 255, ${alphaFill})`;
          }
          ctx.fill();

          // Luminous border shifts from violet to coral-peach at peak rise
          if (elev > 0.08) {
            const borderAlpha = Math.min(0.85, 0.14 + elev * 0.65);
            ctx.strokeStyle =
              elev > 0.55
                ? `rgba(244, 132, 108, ${borderAlpha})`
                : isDark
                  ? `rgba(167, 139, 250, ${borderAlpha})`
                  : `rgba(124, 58, 237, ${borderAlpha})`;
            ctx.lineWidth = 1 + elev * 0.6;
          } else {
            ctx.strokeStyle = isDark
              ? 'rgba(139, 92, 246, 0.11)'
              : 'rgba(139, 92, 246, 0.16)';
            ctx.lineWidth = 1;
          }
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setupGrid);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [tileSize, gap, maxRise, hoverRadius]);

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_85%_75%_at_50%_45%,black_40%,transparent_100%)]',
        className
      )}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
