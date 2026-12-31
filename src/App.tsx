import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RomanticCanvas, type SceneMood } from './components/RomanticCanvas';
import { RosePetals } from './components/RosePetals';
import { CursorHearts } from './components/CursorHearts';
import { HeartExplosion, type BurstEvent } from './components/HeartExplosion';
import { PasswordGate } from './components/PasswordGate';
import { NorhanHero } from './components/NorhanHero';
import { LoveConfession } from './components/LoveConfession';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { SurpriseEnvelope } from './components/SurpriseEnvelope';
import { FinalGalaxyScene } from './components/FinalGalaxyScene';

const SECTION_META: { id: Exclude<SceneMood, 'gate'>; label: string }[] = [
  { id: 'hero', label: 'نورهان' },
  { id: 'letter', label: 'الرسالة' },
  { id: 'showcase', label: 'المفاجآت' },
  { id: 'envelope', label: 'الظرف' },
  { id: 'galaxy', label: 'النهاية' },
];

const MOOD_BACKGROUNDS: Record<SceneMood, string> = {
  gate: 'radial-gradient(ellipse at 50% 35%, #5b102f 0%, #2b0616 48%, #100208 100%)',
  hero: 'radial-gradient(ellipse at 50% 32%, #681337 0%, #31071a 52%, #13030a 100%)',
  letter: 'radial-gradient(ellipse at 50% 50%, #4e0f2b 0%, #240615 58%, #12020a 100%)',
  showcase: 'radial-gradient(ellipse at 50% 42%, #5c1038 0%, #2a061d 54%, #11020b 100%)',
  envelope: 'radial-gradient(ellipse at 50% 48%, #521130 0%, #220616 56%, #0f0209 100%)',
  galaxy: 'radial-gradient(ellipse at 50% 48%, #4d0d3e 0%, #1e0523 50%, #09010b 100%)',
};

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [activeMood, setActiveMood] = useState<SceneMood>('gate');
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [bursts, setBursts] = useState<BurstEvent[]>([]);
  const burstCounterRef = useRef(0);

  const handleBurst = useCallback(
    (x: number, y: number, power: 'normal' | 'massive' = 'normal') => {
      const id = ++burstCounterRef.current;
      setBursts((prev) => [...prev, { id, x, y, power }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 2500);
    },
    []
  );

  // Smooth scroll section observer to dynamically morph background gradient & canvas mood
  useEffect(() => {
    if (!unlocked) {
      setActiveMood('gate');
      return;
    }

    setActiveMood('hero');
    const rawSections: { el: HTMLElement | null; mood: SceneMood }[] = [
      { el: document.getElementById('hero'), mood: 'hero' },
      { el: document.getElementById('confession'), mood: 'letter' },
      { el: document.getElementById('showcase'), mood: 'showcase' },
      { el: document.getElementById('envelope'), mood: 'envelope' },
      { el: document.getElementById('galaxy'), mood: 'galaxy' },
    ];
    const sections = rawSections.filter(
      (item): item is { el: HTMLElement; mood: SceneMood } => item.el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        let best: { mood: SceneMood; ratio: number } | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.el === entry.target);
            if (match && (!best || entry.intersectionRatio > best.ratio)) {
              best = { mood: match.mood, ratio: entry.intersectionRatio };
            }
          }
        }
        if (best) setActiveMood(best.mood);
      },
      { threshold: [0.25, 0.45, 0.65] }
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, [unlocked]);

  const scrollToSection = (sectionId: string) => {
    const domId = sectionId === 'letter' ? 'confession' : sectionId;
    document.getElementById(domId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div dir="rtl" className="relative min-h-screen text-[#fff1f4] overflow-x-clip">
      {/* Smooth cross-fading atmospheric gradient layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 transition-[background] duration-1000 ease-out"
        style={{ background: MOOD_BACKGROUNDS[activeMood] }}
      />

      {/* Ambient Floating Heart Universe + Sparkling Stars + Shooting Stars */}
      <RomanticCanvas mood={activeMood} />

      {/* Falling Rose Petals (intensifies when envelope opens or in galaxy finale) */}
      <RosePetals
        intensity={envelopeOpen || activeMood === 'galaxy' ? 'burst' : 'gentle'}
      />

      {/* Desktop-only subtle cursor heart trail */}
      <CursorHearts />

      {/* Global radial Heart Explosion portal */}
      <HeartExplosion bursts={bursts} />

      {/* Password Gate (Section 1) */}
      <AnimatePresence>
        {!unlocked && (
          <PasswordGate
            onUnlocked={() => {
              setUnlocked(true);
              window.scrollTo({ top: 0 });
            }}
          />
        )}
      </AnimatePresence>

      {/* Main Cinematic Experience */}
      {unlocked && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          {/* Quiet chapter dot rail on desktop (side edge, unobtrusive) */}
          <nav
            aria-label="فصول القصة"
            className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-3.5"
          >
            {SECTION_META.map((sec) => {
              const isActive = activeMood === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  aria-label={sec.label}
                  className="group flex items-center gap-2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-2.5 h-2.5 bg-rose-300 shadow-[0_0_12px_rgba(251,113,133,0.95)]'
                        : 'w-2 h-2 bg-rose-200/35 group-hover:bg-rose-200/80'
                    }`}
                  />
                  <span
                    className={`text-xs font-cairo transition-opacity duration-200 whitespace-nowrap ${
                      isActive
                        ? 'opacity-100 text-rose-100'
                        : 'opacity-0 group-hover:opacity-90 text-rose-200/85'
                    }`}
                  >
                    {sec.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Section 2: Norhan Hero Centerpiece */}
          <NorhanHero onScrollNext={() => scrollToSection('letter')} />

          {/* Section 3: Emotional Love Confession (Typewriter) */}
          <LoveConfession />

          {/* Section 4 & 5: 3D Heart Spotlight & Interactive Love Buttons */}
          <InteractiveShowcase onBurst={handleBurst} />

          {/* Section 6: Special Surprise 3D Envelope */}
          <SurpriseEnvelope
            onOpenChange={setEnvelopeOpen}
            onBurst={handleBurst}
          />

          {/* Section 7: Final Galaxy Scene & Full-Screen Heart Finale */}
          <FinalGalaxyScene onBurst={handleBurst} />

          {/* Quiet romantic footer */}
          <footer className="relative z-10 py-10 px-6 text-center border-t border-rose-200/10">
            <p className="font-tajawal text-sm text-rose-200/65">
              صُنعت بكل حب مخصوص عشان نورهان ❤️
            </p>
          </footer>
        </motion.main>
      )}
    </div>
  );
}
