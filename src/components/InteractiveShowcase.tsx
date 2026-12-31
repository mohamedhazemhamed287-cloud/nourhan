import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Heart, Sparkles, MessageCircleHeart } from 'lucide-react';
import { INTERACTIVE_BUTTONS } from '../data/content';
import { Heart3D } from './Heart3D';

interface InteractiveShowcaseProps {
  onBurst: (x: number, y: number, power?: 'normal' | 'massive') => void;
}

export function InteractiveShowcase({ onBurst }: InteractiveShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [showBtn1, setShowBtn1] = useState(false);
  const [showBtn2, setShowBtn2] = useState(false);
  const [extraIndex, setExtraIndex] = useState<number>(-1);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const triggerFromEvent = (e: React.MouseEvent<HTMLButtonElement>, power: 'normal' | 'massive') => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, power);
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 18, rotateY: px * 22 });
  };

  const handleStageLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleBtn1 = (e: React.MouseEvent<HTMLButtonElement>) => {
    setShowBtn1(true);
    triggerFromEvent(e, 'normal');
  };

  const handleBtn2 = (e: React.MouseEvent<HTMLButtonElement>) => {
    setShowBtn2(true);
    triggerFromEvent(e, 'massive');
    // Secondary delayed center burst for dramatic effect
    window.setTimeout(() => {
      onBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 'massive');
    }, 240);
  };

  const handleBtn3 = (e: React.MouseEvent<HTMLButtonElement>) => {
    setExtraIndex((prev) => (prev + 1) % INTERACTIVE_BUTTONS.extraMessages.length);
    triggerFromEvent(e, 'normal');
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 py-24 sm:py-32"
    >
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-cairo font-bold text-3xl sm:text-4xl md:text-5xl text-rose-50 drop-shadow-[0_4px_24px_rgba(244,63,94,0.4)]"
        >
          {INTERACTIVE_BUTTONS.sectionHeading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-base sm:text-lg text-rose-200/85 font-tajawal"
        >
          {INTERACTIVE_BUTTONS.sectionSub}
        </motion.p>

        {/* Interactive 3D Heart Spotlight with desktop mouse tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 0.3, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          onClick={(e) => {
            onBurst(e.clientX, e.clientY, 'normal');
          }}
          className="my-6 sm:my-8 perspective-1200 cursor-pointer"
          title="اضغطي على القلب"
        >
          <motion.div
            animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            className="preserve-3d"
          >
            <Heart3D size={195} showRays showOrbit />
          </motion.div>
        </motion.div>

        {/* Three Interactive Love Buttons */}
        <div className="w-full max-w-2xl flex flex-col gap-6 mt-2">
          {/* Button 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.button
              type="button"
              onClick={handleBtn1}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto min-w-[280px] rounded-2xl px-8 py-4 font-cairo font-bold text-base sm:text-lg text-rose-50 border border-rose-300/40 bg-[#4a0e29]/70 hover:bg-[#611336]/85 backdrop-blur-md shadow-[0_0_24px_rgba(244,63,94,0.28)] hover:shadow-[0_0_34px_rgba(244,63,94,0.5)] transition-all cursor-pointer flex items-center justify-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
            >
              <Heart className="w-5 h-5 text-rose-300 shrink-0" />
              <span className="whitespace-nowrap">{INTERACTIVE_BUTTONS.btn1Label}</span>
            </motion.button>

            <AnimatePresence>
              {showBtn1 && (
                <motion.p
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="font-cairo font-semibold text-xl sm:text-2xl text-rose-200 py-2 px-4 drop-shadow-[0_0_16px_rgba(251,113,133,0.65)]"
                >
                  {INTERACTIVE_BUTTONS.btn1Reveal}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Button 2 — Massive Heart Explosion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.button
              type="button"
              onClick={handleBtn2}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden w-full sm:w-auto min-w-[280px] rounded-2xl px-8 py-4 font-cairo font-bold text-base sm:text-lg text-white shadow-[0_0_32px_rgba(244,63,94,0.52)] hover:shadow-[0_0_48px_rgba(236,72,153,0.75)] transition-all cursor-pointer flex items-center justify-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
              style={{
                background: 'linear-gradient(135deg, #be123c 0%, #e11d48 50%, #db2777 100%)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-white/25 to-transparent translate-x-full group-hover:-translate-x-full transition-transform duration-700"
              />
              <Sparkles className="relative w-5 h-5 text-rose-100 shrink-0" />
              <span className="relative whitespace-nowrap">{INTERACTIVE_BUTTONS.btn2Label}</span>
            </motion.button>

            <AnimatePresence>
              {showBtn2 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.65, y: 16 }}
                  animate={{ opacity: 1, scale: [0.65, 1.12, 1], y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="font-calligraphy font-bold text-4xl sm:text-6xl text-shimmer-rose py-2 drop-shadow-[0_0_24px_rgba(244,63,94,0.75)]"
                >
                  {INTERACTIVE_BUTTONS.btn2Reveal}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Button 3 — Rotating Cinematic Romantic Messages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.button
              type="button"
              onClick={handleBtn3}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto min-w-[280px] rounded-2xl px-8 py-4 font-cairo font-bold text-base sm:text-lg text-rose-50 border border-pink-300/35 bg-[#360a25]/70 hover:bg-[#4e0f36]/85 backdrop-blur-md shadow-[0_0_24px_rgba(219,39,119,0.28)] hover:shadow-[0_0_34px_rgba(236,72,153,0.52)] transition-all cursor-pointer flex items-center justify-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
            >
              <MessageCircleHeart className="w-5 h-5 text-pink-300 shrink-0" />
              <span className="whitespace-nowrap">{INTERACTIVE_BUTTONS.btn3Label}</span>
            </motion.button>

            <div className="min-h-[72px] flex items-center justify-center px-2">
              <AnimatePresence mode="wait">
                {extraIndex >= 0 && (
                  <motion.div
                    key={extraIndex}
                    initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-xl text-center"
                  >
                    <p className="font-tajawal text-lg sm:text-xl leading-relaxed text-rose-100 drop-shadow-[0_0_14px_rgba(236,72,153,0.45)]">
                      {INTERACTIVE_BUTTONS.extraMessages[extraIndex]}
                    </p>
                    <p className="mt-2 text-xs text-rose-300/70 font-tajawal">
                      {extraIndex + 1} / {INTERACTIVE_BUTTONS.extraMessages.length} · اضغطي تاني عشان تشوفي كلام أكتر
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
