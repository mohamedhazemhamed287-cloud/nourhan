import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { FINAL_SCENE_CONTENT } from '../data/content';

interface FinalGalaxySceneProps {
  onBurst: (x: number, y: number, power?: 'normal' | 'massive') => void;
}

export function FinalGalaxyScene({ onBurst }: FinalGalaxySceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [showSurprise, setShowSurprise] = useState(false);

  const handleOpenFinale = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'massive');
    setShowSurprise(true);

    // Trigger celebratory multi-wave heart fireworks
    const waves = [
      { delay: 220, x: 0.25, y: 0.35 },
      { delay: 480, x: 0.75, y: 0.32 },
      { delay: 780, x: 0.5, y: 0.48 },
      { delay: 1120, x: 0.32, y: 0.65 },
      { delay: 1420, x: 0.68, y: 0.62 },
    ];
    waves.forEach((w) => {
      window.setTimeout(() => {
        onBurst(window.innerWidth * w.x, window.innerHeight * w.y, 'massive');
      }, w.delay);
    });
  };

  const handleExtraBurst = () => {
    onBurst(window.innerWidth * (0.3 + Math.random() * 0.4), window.innerHeight * (0.3 + Math.random() * 0.3), 'massive');
  };

  return (
    <section
      id="galaxy"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 py-28 sm:py-36 overflow-hidden"
    >
      {/* Galaxy nebula atmospheric layers */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none animate-nebula"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(219,39,119,0.28) 0%, rgba(134,25,143,0.22) 34%, rgba(30,6,34,0.18) 65%, transparent 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Giant glowing beating heart behind her name */}
        <div className="relative flex items-center justify-center mb-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 240 220"
            className="absolute w-[280px] h-[255px] sm:w-[400px] sm:h-[365px] animate-heartbeat pointer-events-none"
          >
            <defs>
              <radialGradient id="galaxyHeartGlow" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#f472b6" stopOpacity="0.45" />
                <stop offset="45%" stopColor="#e11d48" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M120 202 C114 196 18 132 18 70 C18 36 46 14 78 14 C98 14 112 25 120 42 C128 25 142 14 162 14 C194 14 222 36 222 70 C222 132 126 196 120 202 Z"
              fill="url(#galaxyHeartGlow)"
              stroke="rgba(253,164,175,0.45)"
              strokeWidth="1.5"
            />
          </svg>

          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 font-calligraphy font-bold text-[5rem] sm:text-[7.5rem] md:text-[9.5rem] leading-[1.2] text-shimmer-rose drop-shadow-[0_0_46px_rgba(244,63,94,0.85)]"
          >
            نورهان
          </motion.h2>
        </div>

        {/* Final wish message */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 space-y-3"
        >
          <p className="font-cairo font-semibold text-xl sm:text-2xl md:text-[1.75rem] text-rose-100 leading-relaxed">
            {FINAL_SCENE_CONTENT.wishLine1}
          </p>
          <p className="font-cairo font-bold text-2xl sm:text-3xl md:text-[2.1rem] text-rose-50 leading-relaxed drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]">
            {FINAL_SCENE_CONTENT.wishLine2}
          </p>
          <p className="pt-2 font-calligraphy text-4xl sm:text-5xl text-rose-300 drop-shadow-[0_0_18px_rgba(251,113,133,0.75)]">
            {FINAL_SCENE_CONTENT.wishLine3}
          </p>
        </motion.div>

        {/* Final Surprise Button */}
        <motion.button
          type="button"
          onClick={handleOpenFinale}
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.85, duration: 0.8 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="group relative mt-12 overflow-hidden rounded-2xl px-9 py-4 font-cairo font-bold text-lg text-white shadow-[0_0_38px_rgba(236,72,153,0.6)] hover:shadow-[0_0_58px_rgba(244,63,94,0.88)] transition-all cursor-pointer flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
          style={{
            background:
              'linear-gradient(135deg, #be123c 0%, #db2777 52%, #a21caf 100%)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-white/25 to-transparent translate-x-full group-hover:-translate-x-full transition-transform duration-700"
          />
          <Sparkles className="relative w-5 h-5 shrink-0" />
          <span className="relative whitespace-nowrap">{FINAL_SCENE_CONTENT.buttonLabel}</span>
        </motion.button>
      </div>

      {/* Full-Screen Final Heart Surprise Overlay */}
      <AnimatePresence>
        {showSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center px-6 py-10 text-center overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, #580b2d 0%, #240417 48%, #090106 100%)',
            }}
          >
            {/* Expanding luminous heartbeat rings */}
            {[0, 1, 2].map((ring) => (
              <motion.div
                key={ring}
                aria-hidden="true"
                initial={{ scale: 0.4, opacity: 0.65 }}
                animate={{ scale: 3.2, opacity: 0 }}
                transition={{
                  duration: 3.2,
                  delay: ring * 1.05,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute w-56 h-56 rounded-full border border-rose-300/45"
                style={{ boxShadow: '0 0 40px rgba(244,63,94,0.4)' }}
              />
            ))}

            {/* Giant center pulsing heart */}
            <motion.div
              initial={{ scale: 0.35, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6 animate-heartbeat"
            >
              <Heart
                className="w-28 h-28 sm:w-36 sm:h-36 text-rose-400 fill-rose-500 drop-shadow-[0_0_46px_rgba(244,63,94,0.95)]"
                strokeWidth={1.2}
              />
            </motion.div>

            {/* Final breathtaking message */}
            <motion.h2
              initial={{ opacity: 0, y: 26, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.35, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 font-calligraphy font-bold text-4xl sm:text-6xl md:text-7xl leading-snug text-shimmer-rose max-w-3xl drop-shadow-[0_0_32px_rgba(244,63,94,0.75)]"
              style={{ textWrap: 'balance' }}
            >
              {FINAL_SCENE_CONTENT.surpriseText}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.85 }}
              className="relative z-10 mt-5 text-lg sm:text-xl text-rose-100/90 font-tajawal max-w-xl"
            >
              {FINAL_SCENE_CONTENT.surpriseSub}
            </motion.p>

            {/* Working action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.7 }}
              className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={handleExtraBurst}
                className="rounded-xl px-7 py-3 font-cairo font-bold text-base text-white bg-gradient-to-l from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 shadow-[0_0_28px_rgba(244,63,94,0.55)] transition-all cursor-pointer"
              >
                {FINAL_SCENE_CONTENT.replayBurstLabel}
              </button>
              <button
                type="button"
                onClick={() => setShowSurprise(false)}
                className="rounded-xl px-7 py-3 font-cairo font-semibold text-base text-rose-100 border border-rose-300/35 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                {FINAL_SCENE_CONTENT.backLabel}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
