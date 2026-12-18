import React, { useEffect, useRef } from 'react';
import { HkThemeId } from '../data/companionData';

interface ThemeBackdropProps {
  theme: HkThemeId;
}

interface TentacleBarb {
  u: number; // 0.1 .. 0.9 along tentacle
  side: 1 | -1;
  phase: number;
  speed: number;
  length: number;
}

interface Tentacle {
  orientation: 'horizontal' | 'vertical';
  anchorRatio: number; // 0..1 across opposite axis
  thickness: number;
  waveAmp: number;
  waveFreq: number;
  speed: number;
  phase: number;
  barbs: TentacleBarb[];
}

interface Bubble {
  xRatio: number;
  y: number;
  radius: number;
  speed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  pulseSpeed: number;
  pulsePhase: number;
}

interface Spark {
  x: number;
  y: number;
  speed: number;
  angle: number;
  length: number;
  radius: number;
  phase: number;
  pulseSpeed: number;
  flutterAmp: number;
}

interface LightRay {
  offsetRatio: number; // -0.2 .. 1.2 across diagonal axis
  width: number;
  speed: number;
  phase: number;
  maxAlpha: number;
  warmIvory: boolean;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createTentacles(): Tentacle[] {
  const rand = seededRandom(1017);
  const tentacles: Tentacle[] = [];

  const hAnchors = [0.08, 0.24, 0.42, 0.62, 0.80, 0.93];
  for (const anchor of hAnchors) {
    const barbs: TentacleBarb[] = [];
    const barbCount = 6;
    for (let i = 0; i < barbCount; i++) {
      barbs.push({
        u: 0.1 + (i / barbCount) * 0.8 + rand() * 0.06,
        side: i % 2 === 0 ? 1 : -1,
        phase: rand() * Math.PI * 2,
        speed: 0.45 + rand() * 0.45,
        length: 11 + rand() * 9,
      });
    }
    tentacles.push({
      orientation: 'horizontal',
      anchorRatio: anchor,
      thickness: 4 + rand() * 2.5,
      waveAmp: 14 + rand() * 14,
      waveFreq: 2.2 + rand() * 1.4,
      speed: 0.7 + rand() * 0.55,
      phase: rand() * Math.PI * 2,
      barbs,
    });
  }

  const vAnchors = [0.12, 0.34, 0.68, 0.89];
  for (const anchor of vAnchors) {
    const barbs: TentacleBarb[] = [];
    const barbCount = 5;
    for (let i = 0; i < barbCount; i++) {
      barbs.push({
        u: 0.12 + (i / barbCount) * 0.76 + rand() * 0.05,
        side: i % 2 === 0 ? 1 : -1,
        phase: rand() * Math.PI * 2,
        speed: 0.42 + rand() * 0.48,
        length: 10 + rand() * 8,
      });
    }
    tentacles.push({
      orientation: 'vertical',
      anchorRatio: anchor,
      thickness: 3.5 + rand() * 2,
      waveAmp: 12 + rand() * 12,
      waveFreq: 2.0 + rand() * 1.2,
      speed: 0.65 + rand() * 0.5,
      phase: rand() * Math.PI * 2,
      barbs,
    });
  }

  return tentacles;
}

function createBubbles(height: number): Bubble[] {
  const rand = seededRandom(2049);
  const bubbles: Bubble[] = [];
  for (let i = 0; i < 28; i++) {
    bubbles.push({
      xRatio: 0.04 + rand() * 0.92,
      y: rand() * Math.max(height, 800),
      radius: 4 + rand() * 16,
      speed: 14 + rand() * 20,
      swayAmp: 6 + rand() * 12,
      swayFreq: 0.5 + rand() * 0.6,
      phase: rand() * Math.PI * 2,
      pulseSpeed: 1.2 + rand() * 1.4,
      pulsePhase: rand() * Math.PI * 2,
    });
  }
  return bubbles;
}

function createSparks(width: number, height: number): Spark[] {
  const rand = seededRandom(3083);
  const sparks: Spark[] = [];
  for (let i = 0; i < 36; i++) {
    sparks.push({
      x: rand() * Math.max(width, 1200),
      y: rand() * Math.max(height, 800),
      speed: 38 + rand() * 48,
      angle: -0.52 - rand() * 0.34, // upward and to the right
      length: 14 + rand() * 22,
      radius: 1.4 + rand() * 1.8,
      phase: rand() * Math.PI * 2,
      pulseSpeed: 2.2 + rand() * 2.5,
      flutterAmp: 6 + rand() * 10,
    });
  }
  return sparks;
}

function createLightRays(): LightRay[] {
  const rand = seededRandom(4099);
  const rays: LightRay[] = [];
  for (let i = 0; i < 10; i++) {
    rays.push({
      offsetRatio: -0.15 + (i / 9) * 1.3 + (rand() - 0.5) * 0.06,
      width: 28 + rand() * 68,
      speed: 0.25 + rand() * 0.32,
      phase: rand() * Math.PI * 2,
      maxAlpha: 0.08 + rand() * 0.09,
      warmIvory: i % 3 === 1,
    });
  }
  return rays;
}

export const ThemeBackdrop: React.FC<ThemeBackdropProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const tentacles = createTentacles();
    const bubbles = createBubbles(height);
    const sparks = createSparks(width, height);
    const rays = createLightRays();

    const drawVoid = (t: number) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const segments = 32;
      for (const tent of tentacles) {
        const pts: { x: number; y: number }[] = [];
        for (let i = 0; i <= segments; i++) {
          const u = i / segments;
          const wave =
            Math.sin(t * tent.speed + u * Math.PI * tent.waveFreq + tent.phase) *
              tent.waveAmp +
            Math.cos(t * tent.speed * 0.63 + u * Math.PI * 1.4 - tent.phase) *
              (tent.waveAmp * 0.35);

          if (tent.orientation === 'horizontal') {
            const x = -24 + u * (width + 48);
            const y = tent.anchorRatio * height + wave;
            pts.push({ x, y });
          } else {
            const x = tent.anchorRatio * width + wave;
            const y = -24 + u * (height + 48);
            pts.push({ x, y });
          }
        }

        // Draw twisting tentacle body
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          const mx = (prev.x + curr.x) * 0.5;
          const my = (prev.y + curr.y) * 0.5;
          ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
        }
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
        ctx.strokeStyle = 'rgba(5, 6, 8, 0.85)';
        ctx.lineWidth = tent.thickness;
        ctx.stroke();

        // Draw barbs that occasionally grow out and retract
        for (const barb of tent.barbs) {
          const rawCycle = Math.sin(t * barb.speed + barb.phase);
          // Barb is visible only during the upper half of its cycle, growing & shrinking smoothly
          if (rawCycle <= 0.05) continue;
          const growth = Math.sin(((rawCycle - 0.05) / 0.95) * Math.PI * 0.5);

          const idx = Math.min(
            segments - 1,
            Math.max(1, Math.floor(barb.u * segments))
          );
          const p0 = pts[idx - 1];
          const p1 = pts[idx + 1];
          const bx = pts[idx].x;
          const by = pts[idx].y;

          const tx = p1.x - p0.x;
          const ty = p1.y - p0.y;
          const len = Math.hypot(tx, ty) || 1;
          const ux = tx / len;
          const uy = ty / len;
          // Normal vector
          const nx = -uy * barb.side;
          const ny = ux * barb.side;

          const barbLen = barb.length * growth;
          const tipX = bx + (nx * 0.82 + ux * 0.48) * barbLen;
          const tipY = by + (ny * 0.82 + uy * 0.48) * barbLen;
          const baseHalf = Math.max(1.5, tent.thickness * 0.55) * growth;

          ctx.beginPath();
          ctx.moveTo(bx - ux * baseHalf, by - uy * baseHalf);
          ctx.lineTo(tipX, tipY);
          ctx.lineTo(bx + ux * baseHalf * 1.4, by + uy * baseHalf * 1.4);
          ctx.closePath();
          ctx.fillStyle = 'rgba(5, 6, 8, 0.88)';
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const drawLifeblood = (t: number, dt: number) => {
      ctx.save();
      for (const b of bubbles) {
        if (dt > 0) {
          b.y -= b.speed * dt;
          if (b.y < -b.radius * 3) {
            b.y = height + b.radius * 3;
          }
        }
        const x =
          b.xRatio * width +
          Math.sin(t * b.swayFreq + b.phase) * b.swayAmp;
        const y = b.y;
        const pulse = 0.5 + 0.5 * Math.sin(t * b.pulseSpeed + b.pulsePhase);

        // Outer luminous blue glow
        const glowRadius = b.radius * (1.55 + pulse * 0.65);
        const aura = ctx.createRadialGradient(x, y, b.radius * 0.2, x, y, glowRadius);
        aura.addColorStop(0, `rgba(76, 201, 240, ${0.14 + pulse * 0.16})`);
        aura.addColorStop(0.55, `rgba(76, 201, 240, ${0.06 + pulse * 0.09})`);
        aura.addColorStop(1, 'rgba(76, 201, 240, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Inner sphere shading
        const sphere = ctx.createRadialGradient(
          x - b.radius * 0.3,
          y - b.radius * 0.3,
          b.radius * 0.08,
          x,
          y,
          b.radius
        );
        sphere.addColorStop(0, `rgba(216, 243, 255, ${0.38 + pulse * 0.2})`);
        sphere.addColorStop(0.5, `rgba(76, 201, 240, ${0.16 + pulse * 0.12})`);
        sphere.addColorStop(1, 'rgba(76, 201, 240, 0.02)');

        ctx.fillStyle = sphere;
        ctx.strokeStyle = `rgba(76, 201, 240, ${0.24 + pulse * 0.24})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, b.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawGrimm = (t: number, dt: number) => {
      ctx.save();
      ctx.lineCap = 'round';
      for (const s of sparks) {
        const vx = Math.cos(s.angle) * s.speed;
        const vy = Math.sin(s.angle) * s.speed;
        if (dt > 0) {
          s.x += vx * dt;
          s.y += vy * dt;
          if (s.x > width + 40 || s.y < -40) {
            if (Math.random() < 0.5) {
              s.x = Math.random() * width;
              s.y = height + 24;
            } else {
              s.x = -24;
              s.y = Math.random() * height;
            }
          }
        }

        const flutter = Math.sin(t * 2.1 + s.phase) * s.flutterAmp;
        const px = s.x + Math.cos(s.angle + Math.PI * 0.5) * flutter * 0.35;
        const py = s.y + Math.sin(s.angle + Math.PI * 0.5) * flutter * 0.35;
        const pulse = 0.5 + 0.5 * Math.sin(t * s.pulseSpeed + s.phase);

        const tailX = px - Math.cos(s.angle) * s.length;
        const tailY = py - Math.sin(s.angle) * s.length;

        // Pulsing red glow halo around spark
        const glowRadius = s.radius * (5 + pulse * 3.5);
        const halo = ctx.createRadialGradient(px, py, 0, px, py, glowRadius);
        halo.addColorStop(0, `rgba(255, 117, 143, ${0.28 + pulse * 0.28})`);
        halo.addColorStop(0.45, `rgba(230, 57, 70, ${0.14 + pulse * 0.16})`);
        halo.addColorStop(1, 'rgba(230, 57, 70, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Diagonal trailing scarlet spark streak
        const streakGrad = ctx.createLinearGradient(tailX, tailY, px, py);
        streakGrad.addColorStop(0, 'rgba(230, 57, 70, 0)');
        streakGrad.addColorStop(1, `rgba(230, 57, 70, ${0.38 + pulse * 0.28})`);
        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = s.radius * 1.15;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Bright ember tip
        ctx.fillStyle = `rgba(255, 179, 193, ${0.55 + pulse * 0.35})`;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawGodhome = (t: number) => {
      ctx.save();

      // Subtle breathing upper-left sanctuary radiance
      const radialPulse = 0.5 + 0.5 * Math.sin(t * 0.45);
      const rad = ctx.createRadialGradient(
        width * 0.18,
        height * 0.12,
        0,
        width * 0.18,
        height * 0.12,
        Math.max(width, height) * 0.65
      );
      rad.addColorStop(0, `rgba(233, 196, 106, ${0.11 + radialPulse * 0.06})`);
      rad.addColorStop(1, 'rgba(233, 196, 106, 0)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, width, height);

      // Diagonal golden light rays slowly appearing and disappearing
      const diag = Math.hypot(width, height);
      ctx.translate(width * 0.5, height * 0.5);
      ctx.rotate((-35 * Math.PI) / 180);

      for (const ray of rays) {
        // Smooth wave from 0 -> 1 -> 0 so rays gradually appear and disappear
        const raw = 0.5 + 0.5 * Math.sin(t * ray.speed + ray.phase);
        const alpha = Math.pow(raw, 1.8) * ray.maxAlpha;
        if (alpha < 0.004) continue;

        const xCenter = (ray.offsetRatio - 0.5) * diag;
        const grad = ctx.createLinearGradient(
          xCenter - ray.width * 0.5,
          0,
          xCenter + ray.width * 0.5,
          0
        );
        const rgb = ray.warmIvory ? '244, 239, 224' : '233, 196, 106';
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.5, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(
          xCenter - ray.width * 0.5,
          -diag,
          ray.width,
          diag * 2
        );
      }

      ctx.restore();
    };

    const renderFrame = (t: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      if (theme === 'void') drawVoid(t);
      else if (theme === 'lifeblood') drawLifeblood(t, dt);
      else if (theme === 'grimm') drawGrimm(t, dt);
      else if (theme === 'godhome') drawGodhome(t);
    };

    if (prefersReducedMotion) {
      renderFrame(1.2, 0);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!document.hidden) {
        elapsed += dt;
        renderFrame(elapsed, dt);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
