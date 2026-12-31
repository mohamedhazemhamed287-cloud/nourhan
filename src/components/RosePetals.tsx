import { useMemo } from 'react';

interface RosePetalsProps {
  intensity?: 'gentle' | 'burst';
}

const PETAL_COLORS = [
  'linear-gradient(135deg, #fb7185 0%, #be123c 100%)',
  'linear-gradient(135deg, #f472b6 0%, #9d174d 100%)',
  'linear-gradient(135deg, #fda4af 0%, #e11d48 100%)',
  'linear-gradient(135deg, #f43f5e 0%, #881337 100%)',
];

export function RosePetals({ intensity = 'gentle' }: RosePetalsProps) {
  const count = intensity === 'burst' ? 30 : 16;

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 10 + (i % 5) * 4.5 + Math.random() * 4;
        return {
          id: i,
          left: (i * (100 / count) + Math.random() * 6) % 100,
          size,
          duration: intensity === 'burst' ? 5.5 + Math.random() * 4 : 9 + Math.random() * 9,
          delay: -(Math.random() * 14),
          sway: (i % 2 === 0 ? 1 : -1) * (35 + Math.random() * 55),
          opacity: intensity === 'burst' ? 0.72 + Math.random() * 0.25 : 0.38 + Math.random() * 0.4,
          color: PETAL_COLORS[i % PETAL_COLORS.length],
          blur: i % 4 === 0 ? 1.2 : 0,
        };
      }),
    [count, intensity]
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-[3]"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-item absolute -top-10 block will-change-transform"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.28}px`,
              borderRadius: '68% 12% 72% 28% / 64% 16% 84% 36%',
              background: p.color,
              opacity: p.opacity,
              filter: p.blur ? `blur(${p.blur}px)` : undefined,
              boxShadow: '0 0 10px rgba(244, 63, 94, 0.35)',
              animation: `petal-fall ${p.duration}s ease-in-out ${p.delay}s infinite`,
              '--petal-sway': `${p.sway}px`,
              '--petal-opacity': `${p.opacity}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
