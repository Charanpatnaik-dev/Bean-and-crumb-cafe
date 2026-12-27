import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MapPin, MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function getBengaluruOpenStatus(): { isOpen: boolean; label: string; detail: string } {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? '0');
    const totalMinutes = hour * 60 + minute;

    const openMinutes = 7 * 60 + 30;
    const closeMinutes = 21 * 60 + 30;
    const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

    return isOpen
      ? { isOpen: true, label: 'Open Now', detail: 'Serving until 9:30 PM IST' }
      : { isOpen: false, label: 'Closed', detail: 'Opens daily at 7:30 AM IST' };
  } catch {
    return { isOpen: true, label: 'Open Daily', detail: '7:30 AM – 9:30 PM IST' };
  }
}

export function VisitFooter() {
  const [copied, setCopied] = useState(false);
  const [openStatus, setOpenStatus] = useState(() => getBengaluruOpenStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(getBengaluruOpenStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="visit"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#F29F3D]/15 bg-gradient-to-b from-[#1D110B] to-[#140B07] pt-20 pb-8 text-[#FFF9F0] sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left: Visit Us Headline + Live Status */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#F29F3D] uppercase">
              Visit Us
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.06] font-medium tracking-tight text-[#FFF9F0]">
              Pull up a chair{' '}
              <span className="italic text-[#F29F3D]">by the window.</span>
            </h2>

            {/* Live Opening Hours Indicator with Pulsing Dot */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#FFF9F0]/15 bg-[#2C1910] px-4 py-2 text-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span
                  className={`animate-subtle-pulse absolute inline-flex h-full w-full rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-400' : 'bg-[#F29F3D]'
                  }`}
                />
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-500' : 'bg-[#D96B1B]'
                  }`}
                />
              </span>
              <span className="font-semibold text-[#FFF9F0]">{openStatus.label}</span>
              <span className="text-[#FFF9F0]/30" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-[#E5D6C8]">{openStatus.detail}</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyAddress}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFF9F0]/22 bg-transparent px-5 py-2.5 text-sm font-medium text-[#FFF9F0] transition-colors hover:border-[#F29F3D] hover:bg-[#D96B1B]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F29F3D]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                    Address copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#F29F3D]" strokeWidth={1.8} />
                    Copy Address
                  </>
                )}
              </motion.button>

              <a
                href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D96B1B] to-[#C2550E] px-5 py-2.5 text-sm font-semibold text-[#FFF9F0] shadow-[0_10px_24px_-10px_rgba(217,107,27,0.7)] transition-all hover:from-[#B8510B] hover:to-[#9F4307] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F29F3D]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Address, Hours & Contact Grid */}
          <dl className="grid grid-cols-1 gap-8 text-sm sm:grid-cols-2 lg:col-span-6 lg:pt-8">
            <div className="border-t border-[#FFF9F0]/14 pt-5">
              <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C7B3A3] uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#F29F3D]" strokeWidth={1.8} aria-hidden="true" />
                Address
              </dt>
              <dd className="mt-2.5 leading-relaxed text-[#FFF9F0]/90">{CAFE_INFO.address}</dd>
            </div>

            <div className="border-t border-[#FFF9F0]/14 pt-5">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#C7B3A3] uppercase">
                Opening Hours
              </dt>
              <dd className="mt-2.5 leading-relaxed text-[#FFF9F0]/90">
                Monday – Sunday
                <br />
                7:30 AM – 9:30 PM
              </dd>
            </div>

            <div className="border-t border-[#FFF9F0]/14 pt-5">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#C7B3A3] uppercase">
                Direct Line
              </dt>
              <dd className="mt-2.5 space-y-1 text-[#FFF9F0]/90">
                <p className="tabular-nums">{CAFE_INFO.phoneDisplay}</p>
                <p className="text-[#C7B3A3]">{CAFE_INFO.email}</p>
              </dd>
            </div>

            <div className="border-t border-[#FFF9F0]/14 pt-5">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#C7B3A3] uppercase">
                Explore
              </dt>
              <dd className="mt-2.5 flex flex-col gap-1.5 text-[#FFF9F0]/90">
                <a href="#menu" className="w-fit transition-colors hover:text-[#F29F3D]">
                  Daily Menu
                </a>
                <a href="#craft" className="w-fit transition-colors hover:text-[#F29F3D]">
                  Our Craft
                </a>
                <a href="#top" className="w-fit transition-colors hover:text-[#F29F3D]">
                  Back to Top
                </a>
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Sunlit Cafe Interior Feature Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="relative mt-16 overflow-hidden rounded-2xl border border-[#FFF9F0]/10 bg-[#2C1910]"
        >
          <img
            src={CAFE_INFO.heroImage}
            alt="Sunlit interior counter at Bean & Crumb Cafe in Indiranagar"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="aspect-[16/9] h-full w-full object-cover sm:aspect-[21/8]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#140B07]/75 via-[#140B07]/25 to-transparent"
          />
          <p className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs tracking-wide text-[#FFF9F0]/90">
            <span>{CAFE_INFO.neighborhood}</span>
            <span>{CAFE_INFO.hoursShort}</span>
          </p>
        </motion.div>

        {/* Oversized Editorial Footer Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="mt-16 border-t border-[#FFF9F0]/10 pt-8"
        >
          <p
            aria-hidden="true"
            className="select-none text-center font-display text-[clamp(3.2rem,13vw,11.5rem)] leading-[0.88] font-medium tracking-tight text-[#FFF9F0]"
          >
            Bean <span className="italic text-[#F29F3D]">&amp;</span> Crumb
          </p>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#FFF9F0]/10 pt-5 text-xs text-[#C7B3A3] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CAFE_INFO.name}
            </p>
            <p>{CAFE_INFO.hours}</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
