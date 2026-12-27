import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { ArrowDownRight, Clock, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';
import { HeroCoffeeBean } from './HeroCoffeeBean';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const HEADLINE_LINES = [
  { text: 'Small-batch coffee', italic: false },
  { text: 'and warm', italic: false },
  { text: 'morning bakes.', italic: true },
];

export function ParallaxHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || event.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 overflow-x-clip bg-gradient-to-b from-[#FFF9F0] via-[#FFF3E1] to-[#FFF9F0] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:flex lg:min-h-[90vh] lg:items-center lg:pt-28 lg:pb-20"
    >
      {/* Sunlit ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 h-[520px] w-[520px] rounded-full bg-[#F29F3D]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[#2D6A4F]/8 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:gap-10 lg:px-8">
        {/* Left Column — Completely unobstructed typography & actions */}
        <div className="relative z-20 flex flex-col justify-center md:col-span-7 lg:col-span-6 lg:pr-4">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="text-xs font-semibold tracking-[0.22em] text-[#2D6A4F] uppercase"
          >
            {CAFE_INFO.neighborhood}
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.98] font-medium tracking-tight text-[#22130C]">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1 + index * 0.11,
                    ease: EASE_EDITORIAL,
                  }}
                  className={`block ${line.italic ? 'italic text-[#D96B1B]' : ''}`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: EASE_EDITORIAL }}
            className="mt-6 max-w-md text-base leading-relaxed text-[#5E4638] sm:text-[17px]"
          >
            Slow-roasted Chikmagalur beans, laminated pastries pulled fresh from the oven each
            morning, and sunlit tables made for lingering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: EASE_EDITORIAL }}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <motion.a
              href="#menu"
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#D96B1B] to-[#C2550E] px-7 py-3.5 text-sm font-semibold text-[#FFF9F0] shadow-[0_14px_30px_-10px_rgba(217,107,27,0.62)] transition-all hover:from-[#B8510B] hover:to-[#9F4307] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B]"
            >
              Browse Menu
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </motion.a>
            <a
              href="#craft"
              className="whitespace-nowrap border-b border-[#22130C]/30 pb-1 text-sm font-medium text-[#22130C] transition-colors hover:border-[#D96B1B] hover:text-[#D96B1B]"
            >
              Explore Our Craft
            </a>
          </motion.div>

          {/* Calm Metadata Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72, ease: EASE_EDITORIAL }}
            className="mt-10 flex flex-col gap-2.5 border-t border-[#22130C]/10 pt-6 text-sm text-[#3E2A20]"
          >
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#D96B1B]" strokeWidth={1.8} aria-hidden="true" />
              <span>{CAFE_INFO.hours}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="max-w-md">{CAFE_INFO.address}</span>
            </p>
          </motion.div>
        </div>

        {/* Right Column — Dedicated photorealistic Arabica bean showcase stage */}
        <div className="relative z-10 flex items-center justify-center md:col-span-5 lg:col-span-6">
          <HeroCoffeeBean heroRef={sectionRef} pointerX={pointerX} pointerY={pointerY} />
        </div>
      </div>
    </section>
  );
}
