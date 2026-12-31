import { AnimatePresence, motion } from 'framer-motion';

export interface BurstEvent {
  id: number;
  x: number;
  y: number;
  count?: number;
  power?: 'normal' | 'massive';
}

interface HeartExplosionProps {
  bursts: BurstEvent[];
}

const BURST_COLORS = [
  '#ff4d6d',
  '#fb7185',
  '#f43f5e',
  '#f472b6',
  '#ec4899',
  '#fda4af',
  '#fde68a',
  '#e879f9',
];

function BurstCluster({ burst }: { burst: BurstEvent }) {
  const isMassive = burst.power === 'massive';
  const count = burst.count ?? (isMassive ? 68 : 34);

  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = isMassive
      ? 110 + Math.random() * Math.min(window.innerWidth * 0.55, 520)
      : 70 + Math.random() * 210;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - (isMassive ? 40 : 25);
    const size = isMassive ? 11 + Math.random() * 20 : 8 + Math.random() * 14;
    const rotation = (Math.random() - 0.5) * 280;
    const duration = isMassive ? 1.4 + Math.random() * 0.9 : 1.0 + Math.random() * 0.6;
    const color = BURST_COLORS[i % BURST_COLORS.length];
    return { id: i, tx, ty, size, rotation, duration, color };
  });

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[70]"
      style={{ transform: `translate(${burst.x}px, ${burst.y}px)` }}
    >
      {/* Expanding shockwave ring */}
      <motion.div
        initial={{ scale: 0.2, opacity: 0.8 }}
        animate={{ scale: isMassive ? 6 : 3.4, opacity: 0 }}
        transition={{ duration: isMassive ? 1.1 : 0.75, ease: 'easeOut' }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-rose-300/70"
        style={{ boxShadow: '0 0 36px rgba(244, 63, 94, 0.7)' }}
      />

      {particles.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 24 24"
          initial={{ x: 0, y: 0, scale: 0.25, opacity: 1, rotate: 0 }}
          animate={{
            x: p.tx,
            y: p.ty,
            scale: [0.3, 1.18, 0.6],
            opacity: [1, 1, 0],
            rotate: p.rotation,
          }}
          transition={{ duration: p.duration, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{
            width: p.size,
            height: p.size,
            filter: `drop-shadow(0 0 8px ${p.color})`,
          }}
          fill={p.color}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      ))}
    </div>
  );
}

export function HeartExplosion({ bursts }: HeartExplosionProps) {
  return (
    <AnimatePresence>
      {bursts.map((burst) => (
        <BurstCluster key={burst.id} burst={burst} />
      ))}
    </AnimatePresence>
  );
}
