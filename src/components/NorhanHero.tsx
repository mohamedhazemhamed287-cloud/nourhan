import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';

interface NorhanHeroProps {
  onScrollNext: () => void;
}

const NAME_LETTERS = ['ن', 'و', 'ر', 'ه', 'ا', 'ن'];

export function NorhanHero({ onScrollNext }: NorhanHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const yName = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const scaleName = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
    >
      {/* Background radiant heartbeat aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div
          className="w-[340px] h-[340px] sm:w-[560px] sm:h-[560px] rounded-full animate-heartbeat-soft"
          style={{
            background:
              'radial-gradient(circle, rgba(244,63,94,0.34) 0%, rgba(190,18,60,0.18) 38%, rgba(131,24,67,0.08) 62%, transparent 76%)',
            filter: 'blur(38px)',
          }}
        />
      </div>

      {/* Main focal centerpiece */}
      <motion.div
        style={{ y: yName, scale: scaleName, opacity: opacityHero }}
        className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-4xl"
      >
        {/* Glowing Heart Framing SVG + Heartbeat Aura behind Norhan */}
        <div className="relative flex items-center justify-center px-8 py-14 sm:px-20 sm:py-20">
          {/* Animated beating filled soft heart directly behind text */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 260 230"
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[310px] h-[275px] sm:w-[480px] sm:h-[420px] md:w-[570px] md:h-[500px] animate-heartbeat pointer-events-none"
          >
            <defs>
              <radialGradient id="heroHeartFill" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#fb7185" stopOpacity="0.28" />
                <stop offset="52%" stopColor="#e11d48" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#881337" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="heroHeartStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fda4af" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#f43f5e" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M130 212 C124 206 20 138 20 74 C20 38 50 14 84 14 C105 14 120 26 130 43 C140 26 155 14 176 14 C210 14 240 38 240 74 C240 138 136 206 130 212 Z"
              fill="url(#heroHeartFill)"
            />
            <motion.path
              d="M130 212 C124 206 20 138 20 74 C20 38 50 14 84 14 C105 14 120 26 130 43 C140 26 155 14 176 14 C210 14 240 38 240 74 C240 138 136 206 130 212 Z"
              fill="none"
              stroke="url(#heroHeartStroke)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              style={{
                filter: 'drop-shadow(0 0 18px rgba(244,63,94,0.75))',
              }}
            />
          </motion.svg>

          {/* Subtle delicate orbiting sparkle dots around name */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            {[
              { top: '16%', right: '18%', delay: 0.2 },
              { top: '24%', left: '16%', delay: 0.7 },
              { bottom: '20%', right: '22%', delay: 1.1 },
              { bottom: '26%', left: '20%', delay: 0.45 },
              { top: '52%', right: '6%', delay: 1.4 },
              { top: '46%', left: '8%', delay: 0.9 },
            ].map((spark, i) => (
              <motion.span
                key={i}
                style={{ top: spark.top, left: spark.left, right: spark.right, bottom: spark.bottom }}
                animate={{
                  scale: [0.4, 1.35, 0.4],
                  opacity: [0.25, 1, 0.25],
                }}
                transition={{
                  duration: 2.6 + (i % 3) * 0.6,
                  repeat: Infinity,
                  delay: spark.delay,
                  ease: 'easeInOut',
                }}
                className="absolute w-2 h-2 rounded-full bg-rose-100 shadow-[0_0_12px_rgba(255,228,230,0.95)]"
              />
            ))}
          </div>

          {/* Huge Arabic Calligraphy Name — Flawless connected ligatures + staggered per-letter illumination */}
          <div className="relative z-10 flex flex-col items-center">
            <h1
              aria-label={HERO_CONTENT.name}
              className="font-calligraphy font-bold text-[5.4rem] sm:text-[8.2rem] md:text-[10.5rem] leading-[1.15] tracking-normal select-none drop-shadow-[0_10px_42px_rgba(244,63,94,0.72)]"
            >
              <motion.span
                initial={{ clipPath: 'inset(0 0 0 100%)', opacity: 0.2, scale: 0.94 }}
                animate={{ clipPath: 'inset(0 0 0 0%)', opacity: 1, scale: 1 }}
                transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="inline-block text-shimmer-rose"
              >
                {HERO_CONTENT.name}
              </motion.span>
            </h1>

            {/* Individual Letter Constellation Echo (every letter animated individually right beneath) */}
            <div
              aria-hidden="true"
              className="mt-1 sm:mt-2 flex items-center justify-center gap-3 sm:gap-5"
            >
              {NAME_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ opacity: 0, y: 18, scale: 0.6 }}
                  animate={{ opacity: [0, 0.95, 0.72], y: [18, 0, -4, 0], scale: 1 }}
                  transition={{
                    delay: 0.75 + idx * 0.14,
                    duration: 1.1,
                    ease: [0.16, 1, 0.3, 1],
                    y: {
                      delay: 1.85 + idx * 0.18,
                      duration: 3.4,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                    },
                  }}
                  className="font-calligraphy text-xl sm:text-2xl md:text-3xl text-rose-200/80 drop-shadow-[0_0_12px_rgba(251,113,133,0.7)]"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 font-cairo font-semibold text-xl sm:text-2xl md:text-3xl text-rose-50/95 leading-relaxed max-w-2xl drop-shadow-[0_2px_18px_rgba(225,29,72,0.5)]"
          style={{ textWrap: 'balance' }}
        >
          {HERO_CONTENT.subtitle}
        </motion.p>
      </motion.div>

      {/* Scroll Down Cue */}
      <motion.button
        type="button"
        onClick={onScrollNext}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.1, duration: 0.8 }}
        className="relative z-10 mt-14 flex flex-col items-center gap-2 text-rose-200/80 hover:text-rose-50 transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 rounded-xl px-4 py-2"
      >
        <span className="text-sm font-tajawal">{HERO_CONTENT.scrollHint}</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-rose-300 group-hover:text-white" />
        </motion.span>
      </motion.button>
    </section>
  );
}
