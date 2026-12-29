import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { formatPriceUSD } from '../config/storeConfig';
import { IPhoneProduct } from '../types/iphone';
import { OptimizedImage } from './OptimizedImage';

interface FeaturedCarouselProps {
  products: IPhoneProduct[];
  onSelectProduct: (product: IPhoneProduct) => void;
}

export function FeaturedCarousel({
  products,
  onSelectProduct,
}: FeaturedCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ canPrev: false, canNext: false, progress: 0, overflow: false });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      const left = Math.max(0, Math.min(max, track.scrollLeft));
      setPosition({
        canPrev: left > 2,
        canNext: max - left > 2,
        progress: max > 2 ? (left / max) * 100 : 0,
        overflow: max > 2,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    Array.from(track.children).forEach(child => observer.observe(child));
    track.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', update);
    };
  }, [products.length]);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;
    const distance = first && second
      ? second.offsetLeft - first.offsetLeft
      : first?.offsetWidth ?? track.clientWidth;
    track.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  if (products.length === 0) return null;

  return (
    <section
      id="destacados"
      className="bg-[#111114] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              Selección curada · Línea Pro &amp; Lanzamientos
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl text-balance">
              Equipos destacados
            </h2>
          </div>

          {position.overflow && (
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                <MoveHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                Deslizá para ver más
              </p>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => move(-1)} disabled={!position.canPrev}
                  aria-label="Equipo destacado anterior" aria-controls="featured-track"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-white">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => move(1)} disabled={!position.canNext}
                  aria-label="Siguiente equipo destacado" aria-controls="featured-track"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-white">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </motion.div>

        <div id="featured-track" ref={trackRef} role="region" aria-label="Carrusel de equipos destacados"
          className="relative no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden pb-1 sm:gap-5"
        >
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.06, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex w-[77vw] shrink-0 snap-start flex-col overflow-clip rounded-2xl border border-white/10 bg-[#18181C] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:border-white/20 sm:w-[min(42vw,22rem)] lg:w-[calc((100%_-_3.75rem)/3.15)]"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="flex w-full min-w-0 flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
              >
                <div className="relative w-full shrink-0 overflow-clip bg-[#1D1D22]">
                  <OptimizedImage
                    src={product.images[0]?.url ?? ''}
                    alt={product.images[0]?.alt ?? product.model}
                    darkFallback
                    containerClassName="aspect-[4/3] w-full"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex w-full min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                      <span>
                        {product.condition} · Batería {product.batteryHealth}%
                      </span>
                      <span
                        className={
                          product.availability === 'Disponible'
                            ? 'font-medium text-zinc-200'
                            : 'font-medium text-amber-300'
                        }
                      >
                        {product.availability}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-[-0.02em] text-white">
                      {product.model}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: product.colorHex }}
                      />
                      <span className="truncate">
                        {product.storage} · {product.color}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-display text-lg font-semibold text-white tabular-nums">
                      {formatPriceUSD(product.priceUSD)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 transition-colors group-hover:text-white">
                      <span>Ver ficha</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
        {position.overflow && (
          <div className="mt-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="text-[10px] font-medium tracking-wide text-zinc-400">DESLIZÁ</span>
            <div className="h-1.5 w-24 rounded-full bg-white/15 overflow-clip">
              <div className="h-full w-1/4 rounded-full bg-white transition-transform duration-150"
                style={{ transform: `translateX(${position.progress * 3}%)` }} />
            </div>
            <ChevronRight size={14} className="text-zinc-300" />
          </div>
        )}
      </div>
    </section>
  );
}
