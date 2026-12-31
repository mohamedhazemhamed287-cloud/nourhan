import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Feather, RotateCcw } from 'lucide-react';
import { CONFESSION_CONTENT } from '../data/content';

export function LoveConfession() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.28 });

  const fullText = CONFESSION_CONTENT.letter;
  const headingWords = CONFESSION_CONTENT.heading.split(' ');

  const [typedCount, setTypedCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (inView && !hasStarted) {
      setHasStarted(true);
    }
  }, [inView, hasStarted]);

  useEffect(() => {
    if (!hasStarted || isComplete) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedCount(fullText.length);
      setIsComplete(true);
      return;
    }

    let index = typedCount;
    let timer = 0;

    const tick = () => {
      if (index >= fullText.length) {
        setIsComplete(true);
        return;
      }

      // Advance smoothly (respecting surrogate pairs for emoji)
      const code = fullText.codePointAt(index);
      const step = code && code > 0xffff ? 2 : 1;
      const char = fullText.slice(index, index + step);
      index += step;
      setTypedCount(index);

      let delay = 26;
      if (char === '\n') delay = 260;
      else if (char === '.' || char === '،' || char === ':') delay = 130;
      else if (char === ' ') delay = 18;

      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, index === 0 ? 450 : 28);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasStarted, isComplete, runId, fullText]);

  const handleRevealAll = () => {
    setTypedCount(fullText.length);
    setIsComplete(true);
  };

  const handleReplay = () => {
    setTypedCount(0);
    setIsComplete(false);
    setHasStarted(true);
    setRunId((id) => id + 1);
  };

  const displayedText = fullText.slice(0, typedCount);

  return (
    <section
      id="confession"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 py-24 sm:py-32"
    >
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* Heading with word-by-word reveal */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="font-cairo font-bold text-3xl sm:text-4xl md:text-5xl text-rose-50 leading-snug drop-shadow-[0_4px_24px_rgba(244,63,94,0.4)]">
            {headingWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={
                  inView
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: 20, filter: 'blur(6px)' }
                }
                transition={{
                  delay: idx * 0.14,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block ml-2.5 last:ml-0"
              >
                {word}
              </motion.span>
            ))}
          </h2>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={inView ? { scaleX: 1, opacity: 1 } : undefined}
            transition={{ delay: 0.65, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 h-[1px] w-36 bg-gradient-to-r from-transparent via-rose-300/75 to-transparent"
          />
        </div>

        {/* Velvet Letter Container (single elevation level, hairline border, no left thick bar) */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl px-7 py-9 sm:px-12 sm:py-12 border border-rose-300/20 backdrop-blur-xl shadow-[0_24px_80px_rgba(12,2,8,0.65)]"
          style={{
            background:
              'linear-gradient(160deg, rgba(64, 13, 33, 0.78) 0%, rgba(36, 7, 20, 0.84) 55%, rgba(28, 5, 16, 0.88) 100%)',
          }}
        >
          {/* Soft corner inner luminance */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-rose-500/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-pink-500/10 blur-3xl"
          />

          {/* Subtle feather emblem */}
          <div className="relative z-10 flex items-center justify-between gap-4 mb-6 pb-4 border-b border-rose-200/12">
            <div className="flex items-center gap-2.5 text-rose-200/85 font-cairo text-sm">
              <Feather className="w-4 h-4 text-rose-300" />
              <span>من القلب إلى نورهان</span>
            </div>

            {!isComplete ? (
              <button
                type="button"
                onClick={handleRevealAll}
                className="text-xs sm:text-sm font-tajawal text-rose-300/85 hover:text-rose-100 underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                اعرضي الرسالة كلها
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-tajawal text-rose-300/85 hover:text-rose-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة الكتابة</span>
              </button>
            )}
          </div>

          {/* Typewriter Body */}
          <div className="relative z-10 min-h-[260px]">
            <p className="font-tajawal text-lg sm:text-[1.22rem] leading-[2.05] text-rose-50/95 whitespace-pre-line">
              {displayedText}
              {!isComplete && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1.15em] align-middle mr-1 bg-rose-300 animate-blink-cursor shadow-[0_0_8px_rgba(251,113,133,0.9)]"
                />
              )}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
