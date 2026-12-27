import { useState } from 'react';
import { Coffee, Croissant } from 'lucide-react';
import type { MenuItem } from '../data/menu';

interface MenuVisualProps {
  item: MenuItem;
  size?: 'card' | 'thumb';
}

function AlmondTartIllustration({ compact }: { compact?: boolean }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF9F0] via-[#FBEFD9] to-[#F3DFC1]"
      aria-label="Illustrated Almond Frangipane Tart on a ceramic plate"
      role="img"
    >
      <svg
        viewBox="0 0 240 180"
        className={
          compact
            ? 'h-full w-full scale-110'
            : 'h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
        }
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="122" cy="126" rx="76" ry="22" fill="#CFAF88" fillOpacity="0.4" />
        <ellipse cx="120" cy="116" rx="76" ry="28" fill="#FFFFFF" stroke="#E2D3BE" strokeWidth="1.4" />
        <ellipse cx="120" cy="114" rx="58" ry="19" fill="#F8F1E6" stroke="#E8DAC5" strokeWidth="1" />
        <circle cx="72" cy="116" r="1" fill="#A68B6E" />
        <circle cx="166" cy="120" r="1.1" fill="#A68B6E" />
        <circle cx="88" cy="128" r="0.9" fill="#A68B6E" />
        <circle cx="152" cy="109" r="0.9" fill="#A68B6E" />

        <path
          d="M72 95 C72 80 94 68 120 68 C146 68 168 80 168 95 L162 110 C162 121 143 129 120 129 C97 129 78 121 78 110 Z"
          fill="#C46218"
          stroke="#8C420E"
          strokeWidth="1.3"
        />
        <ellipse cx="120" cy="91" rx="48" ry="21" fill="#E38B3A" stroke="#9D4E16" strokeWidth="1.2" />
        <ellipse cx="120" cy="90" rx="40" ry="16" fill="#F7D59C" />
        <ellipse cx="120" cy="89" rx="34" ry="12" fill="#F0C273" fillOpacity="0.7" />

        <g fill="#FFF1D6" stroke="#BF8238" strokeWidth="0.9">
          <ellipse cx="105" cy="84" rx="9" ry="4.2" transform="rotate(-18 105 84)" />
          <ellipse cx="123" cy="81" rx="9.5" ry="4.2" transform="rotate(8 123 81)" />
          <ellipse cx="138" cy="88" rx="9" ry="4.2" transform="rotate(24 138 88)" />
          <ellipse cx="100" cy="93" rx="8.5" ry="3.8" transform="rotate(-8 100 93)" />
          <ellipse cx="118" cy="95" rx="9" ry="4" transform="rotate(-14 118 95)" />
          <ellipse cx="133" cy="96" rx="7.5" ry="3.5" transform="rotate(14 133 96)" />
          <ellipse cx="115" cy="88" rx="7" ry="3.2" transform="rotate(30 115 88)" />
        </g>

        <g fill="#FFFFFF" fillOpacity="0.9">
          <circle cx="96" cy="87" r="1" />
          <circle cx="110" cy="79" r="0.9" />
          <circle cx="130" cy="85" r="1" />
          <circle cx="143" cy="93" r="0.9" />
          <circle cx="124" cy="99" r="0.9" />
          <circle cx="109" cy="98" r="0.8" />
        </g>

        <path
          d="M153 108 C163 100 174 90 183 78"
          stroke="#2D6A4F"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <g fill="#40916C">
          <ellipse cx="163" cy="97" rx="4.5" ry="1.6" transform="rotate(-55 163 97)" />
          <ellipse cx="169" cy="98" rx="4.5" ry="1.6" transform="rotate(-10 169 98)" />
          <ellipse cx="171" cy="88" rx="4.5" ry="1.6" transform="rotate(-65 171 88)" />
          <ellipse cx="177" cy="89" rx="4.2" ry="1.5" transform="rotate(-18 177 89)" />
          <ellipse cx="178" cy="80" rx="3.8" ry="1.4" transform="rotate(-55 178 80)" />
        </g>
      </svg>

      {!compact && (
        <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tracking-wide text-[#5E4638]">
          House bake illustration
        </span>
      )}
    </div>
  );
}

function ImageFallback({ item }: { item: MenuItem }) {
  const Icon = item.category === 'Coffee' || item.category === 'Beans' ? Coffee : Croissant;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F5F0E8] to-[#E6DDD0] p-4 text-center text-[#7E7868]">
      <Icon className="h-6 w-6 text-[#B86B2B]" strokeWidth={1.5} aria-hidden="true" />
      <span className="text-xs font-medium text-[#1C1613]">{item.name}</span>
    </div>
  );
}

export function MenuVisual({ item, size = 'card' }: MenuVisualProps) {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const isThumb = size === 'thumb';

  if (item.illustration === 'almond-tart') {
    return <AlmondTartIllustration compact={isThumb} />;
  }

  if (item.pairedImages) {
    const [first, second] = item.pairedImages;
    if (failedUrls[first] && failedUrls[second]) {
      return <ImageFallback item={item} />;
    }

    return (
      <div className="grid h-full w-full grid-cols-2 gap-px bg-[#F5F0E8]">
        {item.pairedImages.map((src, idx) =>
          failedUrls[src] ? (
            <div key={src} className="h-full w-full bg-[#E8DFD2]" />
          ) : (
            <img
              key={src}
              src={src}
              alt={`${item.name} — part ${idx + 1}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setFailedUrls((prev) => ({ ...prev, [src]: true }))}
              className={
                isThumb
                  ? 'h-full w-full object-cover'
                  : 'h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
              }
            />
          )
        )}
      </div>
    );
  }

  if (item.image && !failedUrls[item.image]) {
    return (
      <img
        src={item.image}
        alt={item.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailedUrls((prev) => ({ ...prev, [item.image!]: true }))}
        className={
          isThumb
            ? 'h-full w-full object-cover'
            : 'h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
        }
      />
    );
  }

  return <ImageFallback item={item} />;
}
