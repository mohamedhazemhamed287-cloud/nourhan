import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { ENVELOPE_CONTENT } from '../data/content';

interface SurpriseEnvelopeProps {
  onOpenChange: (isOpen: boolean) => void;
  onBurst: (x: number, y: number, power?: 'normal' | 'massive') => void;
}

export function SurpriseEnvelope({ onOpenChange, onBurst }: SurpriseEnvelopeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [isOpen, setIsOpen] = useState(false);

  const handleToggleOpen = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isOpen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setIsOpen(true);
    onOpenChange(true);
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'normal');
  };

  const handleClose = () => {
    setIsOpen(false);
    onOpenChange(false);
  };

  return (
    <section
      id="envelope"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 py-24 sm:py-32 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Section prompt */}
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-cairo font-bold text-3xl sm:text-4xl md:text-5xl text-rose-50 drop-shadow-[0_4px_24px_rgba(244,63,94,0.42)]"
        >
          {ENVELOPE_CONTENT.prompt}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="mt-3 text-sm sm:text-base text-rose-200/80 font-tajawal"
        >
          {isOpen ? 'دي رسالة من القلب ليكي ❤️' : ENVELOPE_CONTENT.hint}
        </motion.p>

        {/* 3D Floating Envelope Stage */}
        <div className="relative mt-16 sm:mt-20 w-full flex flex-col items-center justify-center min-h-[340px]">
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.9 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="perspective-1200 relative"
          >
            {/* Glowing ambient ring beneath floating envelope */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-[260px] sm:w-[340px] h-16 rounded-full bg-rose-500/25 blur-2xl pointer-events-none"
            />

            {/* Envelope Container */}
            <motion.div
              onClick={handleToggleOpen}
              animate={isOpen ? { y: 40, scale: 0.95 } : { y: [0, -14, 0] }}
              transition={
                isOpen
                  ? { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
              }
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'الرسالة مفتوحة' : 'افتحي الظرف السري'}
              onKeyDown={(e) => {
                if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setIsOpen(true);
                  onOpenChange(true);
                  onBurst(window.innerWidth / 2, window.innerHeight / 2, 'normal');
                }
              }}
              className={`relative w-[300px] h-[200px] sm:w-[390px] sm:h-[250px] preserve-3d select-none ${
                isOpen ? 'cursor-default' : 'cursor-pointer group'
              }`}
            >
              {/* Envelope Back Body */}
              <div
                className="absolute inset-0 rounded-2xl border border-rose-300/35 shadow-[0_24px_65px_rgba(12,2,8,0.75)]"
                style={{
                  background:
                    'linear-gradient(155deg, #6e1538 0%, #440c24 55%, #2b0617 100%)',
                }}
              />

              {/* Inner Pocket Dark Shadow */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-xl bg-gradient-to-b from-[#1f0410] to-[#3f0b20] opacity-85"
              />

              {/* Emerging mini glowing sheet preview inside envelope */}
              <motion.div
                initial={false}
                animate={
                  isOpen
                    ? { y: -115, opacity: 1, scale: 0.96 }
                    : { y: 0, opacity: 0.75, scale: 0.9 }
                }
                transition={{ delay: isOpen ? 0.25 : 0, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-6 top-5 h-[145px] sm:h-[180px] rounded-xl bg-gradient-to-b from-[#fff5f7] to-[#ffe4e6] shadow-[0_0_32px_rgba(251,113,133,0.45)] flex items-start justify-center pt-5 px-4 z-[6]"
              >
                <div className="w-full space-y-2 opacity-60">
                  <div className="mx-auto h-2 w-24 rounded-full bg-rose-400/60" />
                  <div className="h-1.5 w-full rounded-full bg-rose-300/45" />
                  <div className="h-1.5 w-5/6 mx-auto rounded-full bg-rose-300/40" />
                </div>
              </motion.div>

              {/* Envelope Front Side Folds (Left & Right triangles) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl overflow-hidden z-[10] pointer-events-none"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, #5d1130 0%, #3d091f 100%)',
                    clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(225deg, #681436 0%, #410b22 100%)',
                    clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                  }}
                />
                {/* Bottom Fold */}
                <div
                  className="absolute inset-0 border-t border-rose-300/20"
                  style={{
                    background: 'linear-gradient(0deg, #4b0d28 0%, #7c1941 100%)',
                    clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                  }}
                />
              </div>

              {/* 3D Animated Top Flap */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ rotateX: isOpen ? 180 : 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 top-0 h-[58%] preserve-3d origin-top pointer-events-none"
                style={{ zIndex: isOpen ? 2 : 14 }}
              >
                <div
                  className="absolute inset-0 backface-hidden"
                  style={{
                    background: 'linear-gradient(180deg, #8b1c48 0%, #5c112f 100%)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.4))',
                  }}
                />
                {/* Inside surface of flap when flipped open */}
                <div
                  className="absolute inset-0 backface-hidden"
                  style={{
                    transform: 'rotateX(180deg)',
                    background: 'linear-gradient(0deg, #6f1539 0%, #3a091e 100%)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                />
              </motion.div>

              {/* Glowing Wax Heart Seal */}
              <motion.div
                aria-hidden="true"
                animate={
                  isOpen
                    ? { opacity: 0, scale: 1.5, pointerEvents: 'none' }
                    : { opacity: 1, scale: [1, 1.08, 1] }
                }
                transition={
                  isOpen
                    ? { duration: 0.35 }
                    : { duration: 2.0, repeat: Infinity, ease: 'easeInOut' }
                }
                className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[18] w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-[0_0_26px_rgba(244,63,94,0.85)] border border-rose-200/70 group-hover:shadow-[0_0_38px_rgba(251,113,133,1)] transition-shadow"
                style={{
                  background: 'radial-gradient(circle at 35% 30%, #fb7185 0%, #be123c 65%, #700d2d 100%)',
                }}
              >
                <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-rose-50 fill-rose-100" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Unfolded Full Glowing Letter Modal/Reveal */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 z-[65] flex items-center justify-center px-4 py-8 bg-[#0b0206]/82 backdrop-blur-md"
              onClick={handleClose}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.72, y: 70, rotateX: -24 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 40, rotateX: 16 }}
                transition={{ delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl rounded-3xl px-7 py-9 sm:px-11 sm:py-11 border border-rose-200/45 shadow-[0_28px_90px_rgba(244,63,94,0.38)] text-right overflow-y-auto max-h-[86vh]"
                style={{
                  background:
                    'linear-gradient(155deg, #fff5f7 0%, #ffe6eb 48%, #ffd8e3 100%)',
                  color: '#4c0519',
                }}
              >
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={ENVELOPE_CONTENT.closeLabel}
                  className="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center text-rose-900/70 hover:text-rose-950 hover:bg-rose-900/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 mb-5 pb-3 border-b border-rose-900/15">
                  <Heart className="w-4 h-4 text-rose-600 fill-rose-500" />
                  <span className="font-cairo font-bold text-sm text-rose-800">
                    رسالة خاصة إلى نورهان
                  </span>
                </div>

                <p className="font-tajawal text-lg sm:text-[1.22rem] leading-[2.0] text-[#4c0519] whitespace-pre-line font-medium">
                  {ENVELOPE_CONTENT.letterText}
                </p>

                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl px-7 py-2.5 font-cairo font-bold text-sm text-white bg-gradient-to-l from-rose-700 to-pink-600 hover:from-rose-600 hover:to-pink-500 shadow-[0_8px_24px_rgba(225,29,72,0.38)] transition-all cursor-pointer"
                  >
                    {ENVELOPE_CONTENT.closeLabel}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
