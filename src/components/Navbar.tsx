import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

interface NavbarProps {
  totalItems: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#craft', label: 'Our Craft' },
  { href: '#visit', label: 'Visit' },
];

export function Navbar({ totalItems, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 18 });
  const springY = useSpring(magY, { stiffness: 260, damping: 18 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMagneticMove = (event: MouseEvent<HTMLButtonElement>) => {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    magX.set((event.clientX - centerX) * 0.18);
    magY.set((event.clientY - centerY) * 0.18);
  };

  const handleMagneticLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-3.5 sm:px-6">
      <div
        className={`pointer-events-auto flex h-14 w-full max-w-5xl items-center justify-between gap-6 rounded-full px-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-6 ${
          scrolled
            ? 'border border-[#22130C]/10 bg-[#FFF9F0]/86 shadow-[0_14px_40px_-20px_rgba(29,17,11,0.3)] backdrop-blur-md'
            : 'border border-[#D96B1B]/12 bg-[#FFF9F0]/55 backdrop-blur-[4px]'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 font-display text-lg font-semibold tracking-tight text-[#22130C] transition-opacity hover:opacity-80 sm:text-xl"
        >
          {CAFE_INFO.shortName}
        </a>

        {/* Zone 2: Minimal Single-Line Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-[#5E4638] transition-colors hover:text-[#22130C]"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#D96B1B] transition-transform duration-200 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Magnetic Cart Button with Live Animated Badge */}
        <motion.button
          ref={buttonRef}
          type="button"
          onClick={onOpenCart}
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          whileTap={{ scale: 0.95 }}
          style={{ x: springX, y: springY }}
          aria-label={`Open cart with ${totalItems} items`}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#22130C] px-4 py-2 text-xs font-semibold tracking-wide text-[#FFF9F0] shadow-[0_8px_20px_-10px_rgba(29,17,11,0.5)] transition-colors hover:bg-[#D96B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B] sm:text-sm"
        >
          <ShoppingBag className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" strokeWidth={1.9} aria-hidden="true" />
          <span>Cart</span>
          <span className="relative inline-flex h-5 min-w-5 items-center justify-center overflow-hidden rounded-full bg-[#FFF9F0] px-1.5 text-[11px] font-bold text-[#22130C] tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={totalItems}
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 12, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="block leading-none"
              >
                {totalItems}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
    </header>
  );
}
