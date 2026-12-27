import { useEffect, useState, type RefObject } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface HeroCoffeeBeanProps {
  heroRef: RefObject<HTMLElement | null>;
  pointerX: ReturnType<typeof useMotionValue<number>>;
  pointerY: ReturnType<typeof useMotionValue<number>>;
}

const BEAN_WEBP = `${import.meta.env.BASE_URL}src/assets/images/hero_arabica_bean_transparent.webp`;
const BEAN_PNG = `${import.meta.env.BASE_URL}src/assets/images/hero_arabica_bean_transparent.png`;

export function HeroCoffeeBean({ heroRef, pointerX, pointerY }: HeroCoffeeBeanProps) {
  const prefersReducedMotion = useReducedMotion();
  const [viewportMode, setViewportMode] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth;
      if (width < 768) setViewportMode('mobile');
      else if (width < 1024) setViewportMode('tablet');
      else setViewportMode('desktop');
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const isDesktop = viewportMode === 'desktop';
  const isMobile = viewportMode === 'mobile';

  // Smooth spring cursor tracking (desktop only)
  const smoothMouseX = useSpring(pointerX, { stiffness: 90, damping: 22, mass: 0.7 });
  const smoothMouseY = useSpring(pointerY, { stiffness: 90, damping: 22, mass: 0.7 });

  const cursorRotateY = useTransform(smoothMouseX, [-1, 1], [-12, 12]);
  const cursorRotateX = useTransform(smoothMouseY, [-1, 1], [10, -10]);
  const cursorShiftX = useTransform(smoothMouseX, [-1, 1], [-16, 16]);
  const cursorShiftY = useTransform(smoothMouseY, [-1, 1], [-12, 12]);

  // Smooth scroll progress mapped strictly to the hero lifecycle
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    mass: 0.9,
    restDelta: 0.001,
  });

  // Cinematic diagonal downward drift + slow physical axis rotation
  const scrollY = useTransform(
    smoothScroll,
    [0, 1],
    isMobile ? [0, 56] : viewportMode === 'tablet' ? [0, 100] : [0, 165]
  );
  const scrollX = useTransform(
    smoothScroll,
    [0, 1],
    isMobile ? [0, 10] : viewportMode === 'tablet' ? [0, 22] : [0, 38]
  );
  const scrollRotate = useTransform(
    smoothScroll,
    [0, 1],
    isMobile ? [0, 26] : viewportMode === 'tablet' ? [0, 38] : [0, 52]
  );
  const scrollScale = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    isMobile ? [1, 0.96, 0.92] : [1, 0.95, 0.87]
  );

  // Realistic ambient floor shadow softens as the bean travels downward
  const shadowScale = useTransform(smoothScroll, [0, 1], [1, 0.74]);
  const shadowOpacity = useTransform(smoothScroll, [0, 1], [0.28, 0.11]);
  const captionOpacity = useTransform(smoothScroll, [0, 0.22], [0.85, 0]);

  if (imgFailed) {
    return null;
  }

  return (
    <div className="relative flex w-full flex-col items-center justify-center py-6 md:py-4 lg:py-8">
      {/* Subtle warm studio radial aura behind the bean */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[240px] w-[240px] rounded-full bg-gradient-to-br from-[#F29F3D]/26 via-[#D96B1B]/12 to-transparent blur-3xl sm:h-[320px] sm:w-[320px] lg:h-[420px] lg:w-[420px]"
      />

      {/* Quiet delicate framing ring for campaign-style editorial balance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-[#D96B1B]/16 sm:h-[280px] sm:w-[280px] lg:h-[370px] lg:w-[370px]"
      />

      {/* Subtle tiny editorial roast spec tucked beneath orbit ring on desktop */}
      <motion.p
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { opacity: captionOpacity }}
        className="pointer-events-none hidden text-[11px] font-medium tracking-[0.2em] text-[#5E4638] uppercase lg:absolute lg:-bottom-2 lg:block"
      >
        Chikmagalur Arabica · Whole Bean
      </motion.p>

      {/* Scroll-driven diagonal travel & scale layer */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: scrollX,
                y: scrollY,
                scale: scrollScale,
              }
        }
        className="relative z-10 flex flex-col items-center will-change-transform"
      >
        {/* Subtle idle vertical floating animation (isolated from scroll & cursor) */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Subtle desktop cursor parallax & 3D tilt */}
          <motion.div
            style={
              isDesktop && !prefersReducedMotion
                ? {
                    x: cursorShiftX,
                    y: cursorShiftY,
                    perspective: 1100,
                  }
                : undefined
            }
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateZ: scrollRotate,
                      ...(isDesktop
                        ? {
                            rotateX: cursorRotateX,
                            rotateY: cursorRotateY,
                            transformStyle: 'preserve-3d',
                          }
                        : {}),
                    }
              }
              className="relative w-[176px] sm:w-[225px] md:w-[245px] lg:w-[320px] xl:w-[365px]"
            >
              <picture>
                <source srcSet={BEAN_WEBP} type="image/webp" />
                <img
                  src={BEAN_PNG}
                  alt="Macro studio photograph of a roasted single-origin Arabica coffee bean"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  draggable={false}
                  className="aspect-[623/839] h-auto w-full select-none object-contain drop-shadow-[0_26px_38px_rgba(29,17,11,0.28)]"
                />
              </picture>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Realistic soft ambient shadow resting beneath the floating bean */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { opacity: 0.24 }
            : {
                scaleX: shadowScale,
                opacity: shadowOpacity,
              }
        }
        className="pointer-events-none mt-2 lg:mt-4"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { scaleX: [1, 0.86, 1] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-5 w-32 rounded-[100%] bg-[#1D110B] blur-xl sm:w-40 lg:h-6 lg:w-52"
        />
      </motion.div>
    </div>
  );
}
