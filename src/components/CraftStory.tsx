import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { CRAFT_IMAGES } from '../data/menu';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
  sublabel: string;
  duration?: number;
}

function AnimatedStat({ target, suffix = '', label, sublabel, duration = 1400 }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    let frameId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, target, duration]);

  return (
    <div ref={ref} className="border-t border-[#F5F0E8]/15 pt-5">
      <p className="font-display text-4xl font-medium tracking-tight text-[#FFF9F0] tabular-nums sm:text-5xl">
        {displayValue}
        <span className="text-[#F29F3D]">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-[#FFF9F0]">{label}</p>
      <p className="mt-0.5 text-xs text-[#C7B3A3]">{sublabel}</p>
    </div>
  );
}

export function CraftStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const tallImageY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const overlapImageY = useTransform(scrollYProgress, [0, 1], [-22, 34]);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden bg-[#1D110B] py-24 text-[#FFF9F0] sm:py-32"
    >
      {/* Warm glowing amber & subtle botanical ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/5 -right-24 h-[520px] w-[520px] rounded-full bg-[#E07A22]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-[420px] w-[420px] rounded-full bg-[#2D6A4F]/18 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left: Editorial Copy & Animated Stat Counters */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#F29F3D] uppercase">
            Our Craft
          </p>

          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.05] font-medium tracking-tight text-[#FFF9F0]">
            Patience in every roast,{' '}
            <span className="italic text-[#F29F3D]">precision in every fold.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FFF9F0]/80">
            Every cup at Bean &amp; Crumb begins with high-altitude arabica harvested from single
            estates across Chikmagalur, roasted weekly in small batches for sweetness, clarity, and
            comforting warmth. Before the doors open each sunrise, our pastry bench is already
            dusting flour over slow-fermented dough folded with cultured butter and whole spices.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <AnimatedStat
              target={24}
              suffix="h"
              label="Cold Fermentation"
              sublabel="Layered pastry dough"
            />
            <AnimatedStat
              target={100}
              suffix="%"
              label="Chikmagalur Arabica"
              sublabel="Single-origin estates"
            />
            <div className="border-t border-[#FFF9F0]/15 pt-5">
              <p className="font-display text-4xl font-medium tracking-tight text-[#FFF9F0] tabular-nums sm:text-5xl">
                7:30<span className="ml-1 text-2xl text-[#F29F3D]">AM</span>
              </p>
              <p className="mt-2 text-sm font-medium text-[#FFF9F0]">Fresh Batch</p>
              <p className="mt-0.5 text-xs text-[#C7B3A3]">First trays out daily</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Staggered Overlapping Editorial Photography */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg pb-12 sm:pb-16 lg:max-w-none">
            <motion.div
              style={{ y: tallImageY }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
              className="ml-auto w-[84%] overflow-hidden rounded-2xl bg-[#2C1910] shadow-[0_36px_80px_-28px_rgba(0,0,0,0.7)] sm:w-[78%]"
            >
              <img
                src={CRAFT_IMAGES.pastry}
                alt="Baker dusting flour over golden laminated croissant dough"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="aspect-[3/4] h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              style={{ y: overlapImageY }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
              className="absolute bottom-0 left-0 w-[56%] overflow-hidden rounded-2xl border-4 border-[#1D110B] bg-[#2C1910] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.8)] sm:w-[50%]"
            >
              <img
                src={CRAFT_IMAGES.roastery}
                alt="Freshly roasted Chikmagalur arabica beans in a bronze cooling tray"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
