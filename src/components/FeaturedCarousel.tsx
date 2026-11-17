import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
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

          <p className="text-xs text-zinc-500 sm:text-right">
            Deslizá horizontalmente para explorar
          </p>
        </motion.div>

        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:gap-6">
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
              className="group flex w-[84vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#18181C] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:w-[22rem] lg:w-[24rem]"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
              >
                <div className="relative overflow-hidden bg-[#1D1D22]">
                  <OptimizedImage
                    src={product.images[0].url}
                    alt={product.images[0].alt}
                    darkFallback
                    containerClassName="aspect-[4/3] w-full"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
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
      </div>
    </section>
  );
}
