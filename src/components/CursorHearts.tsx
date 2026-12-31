import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface TrailHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  driftX: number;
  color: string;
}

const COLORS = ['#fb7185', '#f472b6', '#fda4af', '#e11d48', '#f9a8d4'];

export function CursorHearts() {
  const [hearts, setHearts] = useState<TrailHeart[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let idCounter = 0;
    let lastEmit = 0;

    const handleMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastEmit < 65) return;
      lastEmit = now;

      const id = ++idCounter;
      const newHeart: TrailHeart = {
        id,
        x: e.clientX,
        y: e.clientY,
        size: 8 + Math.random() * 7,
        driftX: (Math.random() - 0.5) * 28,
        color: COLORS[id % COLORS.length],
      };

      setHearts((prev) => [...prev.slice(-14), newHeart]);
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((item) => item.id !== id));
      }, 900);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.svg
            key={heart.id}
            viewBox="0 0 24 24"
            initial={{
              x: heart.x - heart.size / 2,
              y: heart.y - heart.size / 2,
              opacity: 0.9,
              scale: 0.6,
            }}
            animate={{
              x: heart.x - heart.size / 2 + heart.driftX,
              y: heart.y - 44 - Math.random() * 22,
              opacity: 0,
              scale: 1.25,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="absolute top-0 left-0 will-change-transform"
            style={{
              width: heart.size,
              height: heart.size,
              filter: `drop-shadow(0 0 6px ${heart.color})`,
            }}
            fill={heart.color}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
}
