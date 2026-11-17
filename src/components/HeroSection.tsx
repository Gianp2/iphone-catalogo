import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronDown, Smartphone } from 'lucide-react';
import { buildWhatsAppGeneralUrl } from '../config/storeConfig';
import { HERO_MEDIA } from '../data/iphones';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 34]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 1.04]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.78],
    [1, prefersReducedMotion ? 1 : 0.2]
  );

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="h-svh-safe relative flex flex-col justify-between overflow-hidden bg-[#000000] pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Top Monumental Editorial Block */}
        <div className="flex shrink-0 flex-col items-center pt-5 pb-3 text-center sm:pt-7 sm:pb-4 lg:pt-8 lg:pb-4">
          <h1 className="max-w-3xl font-display text-[clamp(2.1rem,7.6vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 22, filter: 'blur(8px)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, filter: 'blur(0px)' }
              }
              transition={{ duration: 0.72, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="block text-white"
            >
              Encontrá tu
            </motion.span>
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 26, filter: 'blur(10px)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, filter: 'blur(0px)' }
              }
              transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
            >
              próximo iPhone.
            </motion.span>
          </h1>

          <motion.p
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, filter: 'blur(4px)' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-md text-[14px] leading-relaxed text-zinc-400 sm:mt-3.5 sm:text-base"
          >
            Equipos nuevos y seminuevos. Elegí el ideal para vos.
          </motion.p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3">
            <motion.button
              type="button"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToCatalog}
              className="group inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-4 text-[12.5px] font-semibold text-zinc-950 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-8px_rgba(255,255,255,0.28)] transition-colors duration-150 hover:bg-zinc-200 sm:h-10 sm:px-5 sm:text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explorar catálogo</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <motion.a
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={{ scale: 0.98 }}
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.04] px-3.5 text-[12.5px] font-medium text-zinc-200 whitespace-nowrap backdrop-blur-xs transition-all duration-150 hover:border-white/30 hover:bg-white/[0.09] hover:text-white sm:h-10 sm:px-4.5 sm:text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Consultar por WhatsApp</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </motion.a>
          </div>
        </div>

        {/* Protagonist Centerpiece Hardware Stage (Exact Image & Pure Black Background) */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 34, scale: 0.92, filter: 'blur(10px)' }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 1.05, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex min-h-0 flex-1 items-end justify-center pt-4 pb-1 sm:items-center sm:pt-5 sm:pb-1"
        >
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="relative -mx-8 flex h-full w-[calc(100%+4rem)] max-w-7xl items-center justify-center sm:-mx-4 sm:w-[calc(100%+2rem)] lg:mx-0 lg:w-full"
          >
            <div className="relative inline-flex max-h-full max-w-full items-center justify-center overflow-hidden">
              {imgError ? (
                <div
                  role="img"
                  aria-label={HERO_MEDIA.alt}
                  className="flex aspect-[16/9] max-h-full w-full flex-col items-center justify-center gap-2 bg-[#000000] text-zinc-500"
                >
                  <Smartphone className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
                  <span className="text-xs">{HERO_MEDIA.alt}</span>
                </div>
              ) : (
                <img
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 52% 52% at 50% 50%, #000 68%, transparent 99%)',
                    maskImage:
                      'radial-gradient(ellipse 52% 52% at 50% 50%, #000 68%, transparent 99%)',
                  }}
                  className="block h-auto w-auto max-h-full max-w-full scale-[1.06] select-none"
                />
              )}

              {/* Seamless perimeter melt into #000000 pure black canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_53%_53%_at_50%_50%,transparent_64%,#000000_98%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#000000_0%,transparent_9%,transparent_91%,#000000_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000000_0%,transparent_9%,transparent_88%,#000000_100%)]"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Discreet Bottom Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex shrink-0 justify-center pb-0.5 sm:pb-1"
        >
          <button
            type="button"
            onClick={scrollToCatalog}
            aria-label="Desplazarse al catálogo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
