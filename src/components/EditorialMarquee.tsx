const MARQUEE_PHRASES = [
  'SMALL-BATCH ROASTED',
  'CHIKMAGALUR SINGLE ORIGIN',
  'FRESH LAMINATED PASTRIES',
  'INDIRANAGAR, BENGALURU',
];

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_PHRASES.map((phrase) => (
        <span
          key={phrase}
          className="inline-flex items-center whitespace-nowrap px-6 text-xs font-medium tracking-[0.22em] text-[#F5F0E8]/90 sm:px-8 sm:text-[13px]"
        >
          <span>{phrase}</span>
          <span
            aria-hidden="true"
            className="ml-12 inline-block h-1.5 w-1.5 rounded-full bg-[#F29F3D] sm:ml-16"
          />
        </span>
      ))}
    </div>
  );
}

export function EditorialMarquee() {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-[#F29F3D]/20 bg-[#1D110B] py-4 select-none"
      aria-label="Roastery and bakery highlights"
    >
      <div className="animate-editorial-marquee flex w-max items-center">
        <MarqueeTrack />
        <MarqueeTrack />
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  );
}
