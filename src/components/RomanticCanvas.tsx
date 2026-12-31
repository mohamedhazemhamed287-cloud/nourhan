import { useEffect, useRef } from 'react';

export type SceneMood = 'gate' | 'hero' | 'letter' | 'showcase' | 'envelope' | 'galaxy';

interface FloatingHeart {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  swayOffset: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  baseOpacity: number;
  pulsePhase: number;
  pulseSpeed: number;
  color: string;
  glow: boolean;
  // Galaxy orbit properties
  orbitAngle: number;
  orbitRadius: number;
  orbitSpeed: number;
}

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

const HEART_COLORS = [
  '#fb7185', // rose-400
  '#f43f5e', // rose-500
  '#e11d48', // rose-600
  '#f472b6', // pink-400
  '#ec4899', // pink-500
  '#fda4af', // rose-300
  '#f9a8d4', // pink-300
  '#c084fc', // purple-400 soft touch
];

function drawHeartPath(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, -s * 0.25, -s * 1.05, -s * 0.25, -s * 1.05, s * 0.35);
  ctx.bezierCurveTo(-s * 1.05, s * 0.85, -s * 0.45, s * 1.25, 0, s * 1.65);
  ctx.bezierCurveTo(s * 0.45, s * 1.25, s * 1.05, s * 0.85, s * 1.05, s * 0.35);
  ctx.bezierCurveTo(s * 1.05, -s * 0.25, 0, -s * 0.25, 0, s * 0.35);
  ctx.closePath();
}

interface RomanticCanvasProps {
  mood: SceneMood;
}

export function RomanticCanvas({ mood }: RomanticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const moodRef = useRef<SceneMood>(mood);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    const isMobile = width < 768;
    const heartCount = prefersReduced ? 32 : isMobile ? 85 : 135;
    const starCount = prefersReduced ? 45 : isMobile ? 80 : 140;

    const hearts: FloatingHeart[] = Array.from({ length: heartCount }, (_, i) => {
      const size = Math.random() < 0.16 ? 12 + Math.random() * 14 : 5 + Math.random() * 8;
      const baseOpacity = 0.18 + Math.random() * 0.52;
      const maxDim = Math.max(width, height);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedY: 0.25 + Math.random() * 0.85,
        swayAmp: 12 + Math.random() * 34,
        swaySpeed: 0.4 + Math.random() * 0.9,
        swayOffset: Math.random() * Math.PI * 2,
        rotation: (Math.random() - 0.5) * 0.9,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        opacity: baseOpacity,
        baseOpacity,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 1.1 + Math.random() * 2.2,
        color: HEART_COLORS[i % HEART_COLORS.length],
        glow: Math.random() < 0.35,
        orbitAngle: Math.random() * Math.PI * 2,
        orbitRadius: 90 + Math.random() * Math.min(maxDim * 0.38, 420),
        orbitSpeed: (0.14 + Math.random() * 0.28) * (Math.random() < 0.5 ? 1 : -1),
      };
    });

    const stars: StarParticle[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.9,
      alpha: 0.2 + Math.random() * 0.75,
      twinkleSpeed: 0.8 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() < 0.25 ? '#fbcfe8' : Math.random() < 0.15 ? '#fde68a' : '#fff1f2',
    }));

    const shootingStars: ShootingStar[] = [];
    let lastShootingStar = performance.now();
    let rafId = 0;
    let galaxyBlend = moodRef.current === 'galaxy' ? 1 : 0;

    const spawnShootingStar = () => {
      const startX = width * (0.15 + Math.random() * 0.8);
      const startY = Math.random() * height * 0.38;
      const angle = Math.PI * (0.68 + Math.random() * 0.18); // down-left sweep
      const speed = 7 + Math.random() * 6;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 80 + Math.random() * 110,
        life: 0,
        maxLife: 55 + Math.random() * 35,
        color: Math.random() < 0.4 ? '#fda4af' : '#fff1f2',
      });
    };

    const render = (now: number) => {
      const t = now * 0.001;
      const currentMood = moodRef.current;
      const targetGalaxy = currentMood === 'galaxy' ? 1 : 0;
      galaxyBlend += (targetGalaxy - galaxyBlend) * 0.025;

      ctx.clearRect(0, 0, width, height);

      // Draw sparkling stars
      const starBoost = currentMood === 'galaxy' ? 1.25 : currentMood === 'hero' ? 1.05 : 0.8;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReduced
          ? 0.75
          : 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);
        const a = Math.min(1, s.alpha * twinkle * starBoost);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        if (s.radius > 1.8 && a > 0.5) {
          ctx.globalAlpha = a * 0.35;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw occasional shooting stars
      if (!prefersReduced && now - lastShootingStar > (currentMood === 'galaxy' ? 2400 : 4200)) {
        if (Math.random() < 0.65) {
          spawnShootingStar();
          lastShootingStar = now;
        }
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;
        const progress = st.life / st.maxLife;
        const alpha = progress < 0.2 ? progress * 5 : Math.max(0, 1 - (progress - 0.2) / 0.8);

        const tailX = st.x - (st.vx / Math.hypot(st.vx, st.vy)) * st.length;
        const tailY = st.y - (st.vy / Math.hypot(st.vx, st.vy)) * st.length;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 241, 244, ${alpha})`);
        grad.addColorStop(0.35, `rgba(251, 113, 133, ${alpha * 0.7})`);
        grad.addColorStop(1, 'rgba(244, 63, 94, 0)');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      // Draw Floating Heart Universe (smoothly gathers & orbits in galaxy mode)
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];

        if (!prefersReduced) {
          h.y -= h.speedY;
          h.rotation += h.rotSpeed;
          h.orbitAngle += h.orbitSpeed * 0.012;

          if (h.y < -40) {
            h.y = height + 25 + Math.random() * 40;
            h.x = Math.random() * width;
          }
        }

        const swayX = prefersReduced ? 0 : Math.sin(t * h.swaySpeed + h.swayOffset) * h.swayAmp;
        const floatX = h.x + swayX;
        const floatY = h.y;

        // Orbit target around center for final galaxy scene
        const orbitX = cx + Math.cos(h.orbitAngle) * h.orbitRadius;
        const orbitY = cy + Math.sin(h.orbitAngle) * h.orbitRadius * 0.62;

        const drawX = floatX + (orbitX - floatX) * galaxyBlend;
        const drawY = floatY + (orbitY - floatY) * galaxyBlend;

        const pulse = prefersReduced
          ? 1
          : 0.85 + 0.25 * Math.sin(t * h.pulseSpeed + h.pulsePhase);
        const alphaBoost = currentMood === 'gate' ? 1.15 : currentMood === 'galaxy' ? 1.25 : 0.85;
        const finalAlpha = Math.min(0.95, h.baseOpacity * (0.7 + 0.35 * pulse) * alphaBoost);

        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(h.rotation * (1 - galaxyBlend * 0.5));
        ctx.scale(pulse, pulse);
        ctx.globalAlpha = finalAlpha;
        ctx.fillStyle = h.color;

        if (h.glow && !isMobile) {
          ctx.shadowColor = h.color;
          ctx.shadowBlur = currentMood === 'galaxy' ? 16 : 11;
        }

        drawHeartPath(ctx, h.size);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  );
}
