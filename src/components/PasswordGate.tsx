import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Sparkles } from 'lucide-react';
import { GATE_CONTENT, UNLOCK_PASSWORD } from '../data/content';
import { Heart3D } from './Heart3D';

interface PasswordGateProps {
  onUnlocked: () => void;
}

type TransitionStage = 'idle' | 'darken' | 'shatter';

interface ShatterParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

const SHATTER_COLORS = [
  '#ff4d6d',
  '#fb7185',
  '#f43f5e',
  '#f472b6',
  '#ec4899',
  '#fda4af',
  '#fbcfe8',
  '#fde68a',
  '#ffffff',
];

function drawMiniHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, -s * 0.25, -s * 1.05, -s * 0.25, -s * 1.05, s * 0.35);
  ctx.bezierCurveTo(-s * 1.05, s * 0.85, -s * 0.45, s * 1.25, 0, s * 1.65);
  ctx.bezierCurveTo(s * 0.45, s * 1.25, s * 1.05, s * 0.85, s * 1.05, s * 0.35);
  ctx.bezierCurveTo(s * 1.05, -s * 0.25, 0, -s * 0.25, 0, s * 0.35);
  ctx.closePath();
}

function ShatterHeartCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width * 0.5;
    const cy = height * 0.5;

    // Seed 170 glowing hearts initially arranged in a heart silhouette that breaks outward
    const particles: ShatterParticle[] = Array.from({ length: 170 }, (_, i) => {
      const t = (Math.PI * 2 * i) / 170;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const scale = Math.min(width, height) * 0.012;
      const jitter = 0.5 + Math.random() * 0.85;
      const px = cx + hx * scale * jitter;
      const py = cy + hy * scale * jitter;

      const angle = Math.atan2(py - cy, px - cx) + (Math.random() - 0.5) * 0.35;
      const speed = 3.2 + Math.random() * 11.5;

      return {
        x: px,
        y: py,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 2,
        size: 7 + Math.random() * 16,
        rotation: (Math.random() - 0.5) * 2,
        rotSpeed: (Math.random() - 0.5) * 0.14,
        alpha: 1,
        life: 0,
        maxLife: 85 + Math.random() * 55,
        color: SHATTER_COLORS[i % SHATTER_COLORS.length],
      };
    });

    let rafId = 0;
    const step = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.976;
        p.vy = p.vy * 0.976 + 0.06;
        p.rotation += p.rotSpeed;
        const progress = p.life / p.maxLife;
        p.alpha = progress < 0.15 ? 1 : Math.max(0, 1 - (progress - 0.15) / 0.85);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 14;
        drawMiniHeart(ctx, p.size * (1 - progress * 0.25));
        ctx.fill();
        ctx.restore();
      }
      if (alive) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[95]"
    />
  );
}

export function PasswordGate({ onUnlocked }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [stage, setStage] = useState<TransitionStage>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stage !== 'idle') return;

    const normalized = password.trim();
    if (normalized === UNLOCK_PASSWORD) {
      setErrorMsg('');
      setStage('darken');

      const t1 = window.setTimeout(() => {
        setStage('shatter');
      }, 950);

      const t2 = window.setTimeout(() => {
        onUnlocked();
      }, 2700);

      timersRef.current.push(t1, t2);
    } else {
      setErrorMsg(GATE_CONTENT.wrongHint);
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden px-5 py-8"
      style={{
        background:
          'radial-gradient(ellipse at 50% 35%, #5b102f 0%, #2b0616 48%, #100208 100%)',
      }}
    >
      {/* Animated burgundy/pink ambient depth glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-65 animate-nebula"
        style={{
          background:
            'radial-gradient(circle at 28% 22%, rgba(225, 29, 72, 0.28) 0%, transparent 48%), radial-gradient(circle at 75% 78%, rgba(236, 72, 153, 0.22) 0%, transparent 52%), radial-gradient(circle at 50% 50%, rgba(157, 23, 77, 0.3) 0%, transparent 62%)',
        }}
      />

      {/* Gate Content */}
      <motion.div
        animate={{
          opacity: stage === 'idle' ? 1 : 0,
          scale: stage === 'idle' ? 1 : 0.92,
        }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-lg w-full"
      >
        {/* Center Giant 3D Heart */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2 sm:mb-4 -mt-4"
        >
          <Heart3D size={160} showRays showOrbit />
        </motion.div>

        {/* Gradual Reveal Message 1 */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-cairo font-bold text-2xl sm:text-3xl md:text-[2.15rem] leading-relaxed text-rose-50 drop-shadow-[0_4px_24px_rgba(244,63,94,0.45)]"
          style={{ textWrap: 'balance' }}
        >
          {GATE_CONTENT.line1}
        </motion.h1>

        {/* Gradual Reveal Message 2 */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-base sm:text-lg text-rose-200/90 font-tajawal"
        >
          {GATE_CONTENT.line2}
        </motion.p>

        {/* Password Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 w-full max-w-sm flex flex-col gap-4"
        >
          <motion.div
            key={shakeKey}
            animate={shakeKey > 0 ? { x: [0, -10, 10, -7, 7, 0] } : undefined}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-rose-300/75">
              <Lock className="w-4 h-4" />
            </div>

            <input
              type={showPass ? 'text' : 'password'}
              inputMode="numeric"
              autoComplete="off"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder={GATE_CONTENT.inputPlaceholder}
              aria-label="كلمة المرور"
              className="w-full rounded-2xl bg-[#2a0817]/80 border border-rose-400/35 px-12 py-3.5 text-center text-lg tracking-[0.28em] text-rose-50 placeholder:tracking-normal placeholder:text-rose-300/50 focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-500/40 backdrop-blur-md transition-all"
            />

            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? 'إخفاء الرقم السري' : 'إظهار الرقم السري'}
              className="absolute inset-y-0 left-3 flex items-center justify-center px-2 text-rose-300/75 hover:text-rose-100 transition-colors cursor-pointer"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </motion.div>

          <AnimatePresence>
            {errorMsg && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                role="alert"
                className="text-sm text-rose-300 font-tajawal"
              >
                {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative w-full overflow-hidden rounded-2xl py-3.5 px-6 font-cairo font-bold text-lg text-white cursor-pointer transition-all shadow-[0_0_28px_rgba(244,63,94,0.48)] hover:shadow-[0_0_42px_rgba(244,63,94,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
            style={{
              background:
                'linear-gradient(135deg, #be123c 0%, #e11d48 48%, #db2777 100%)',
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-white/25 to-transparent translate-x-full group-hover:-translate-x-full transition-transform duration-700"
            />
            <span className="relative flex items-center justify-center gap-2 whitespace-nowrap">
              {GATE_CONTENT.buttonLabel}
            </span>
          </motion.button>
        </motion.form>
      </motion.div>

      {/* Darkening + Giant Shattering Heart Cinematic Overlay */}
      <AnimatePresence>
        {stage !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#090105]/95"
          >
            {/* Central radiant flash on shatter */}
            {stage === 'shatter' && (
              <motion.div
                initial={{ scale: 0.3, opacity: 1 }}
                animate={{ scale: 4.2, opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-48 h-48 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,241,244,0.95) 0%, rgba(251,113,133,0.75) 35%, rgba(219,39,119,0.2) 65%, transparent 100%)',
                }}
              />
            )}

            {/* Giant glowing heart expanding then shattering */}
            <AnimatePresence>
              {stage === 'darken' && (
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{
                    scale: [0.4, 1.2, 1.05, 1.38],
                    opacity: [0, 1, 1, 1],
                  }}
                  exit={{
                    scale: 1.85,
                    opacity: 0,
                    filter: 'blur(12px)',
                    transition: { duration: 0.32, ease: 'easeOut' },
                  }}
                  transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col items-center"
                >
                  <Heart3D size={240} showRays showOrbit={false} />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25 }}
                    className="mt-2 flex items-center gap-2 text-rose-200/90 text-sm font-cairo"
                  >
                    <Sparkles className="w-4 h-4 text-rose-300" />
                    <span>المفاجأة بتفتح ليكي...</span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 170 glowing shattering hearts */}
            <ShatterHeartCanvas active={stage === 'shatter'} />

            {/* Whispered reveal right after shatter */}
            {stage === 'shatter' && (
              <motion.p
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0.85, 1.06, 1.08, 1.12] }}
                transition={{ delay: 0.35, duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-[96] font-calligraphy text-6xl sm:text-8xl text-shimmer-rose drop-shadow-[0_0_32px_rgba(244,63,94,0.85)]"
              >
                نورهان
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
