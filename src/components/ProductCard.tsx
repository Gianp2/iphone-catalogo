import { motion } from 'motion/react';
import { ArrowUpRight, Check, Eye, Scale } from 'lucide-react';
import { buildWhatsAppProductUrl, formatPriceUSD } from '../config/storeConfig';
import { IPhoneProduct } from '../types/iphone';
import { OptimizedImage } from './OptimizedImage';

interface ProductCardProps {
  product: IPhoneProduct;
  index: number;
  isCompared: boolean;
  compareLimitReached: boolean;
  onSelect: (product: IPhoneProduct) => void;
  onToggleCompare: (product: IPhoneProduct) => void;
}

export function ProductCard({
  product,
  index,
  isCompared,
  compareLimitReached,
  onSelect,
  onToggleCompare,
}: ProductCardProps) {
  const isReserved = product.availability === 'Reservado';
  const disableCompareAdd = !isCompared && compareLimitReached;

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.42,
        delay: Math.min((index % 3) * 0.05, 0.15),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ease-out hover:-translate-y-1 ${
        isCompared
          ? 'border-zinc-950 shadow-[0_16px_38px_-16px_rgba(10,10,14,0.22)] ring-1 ring-zinc-950'
          : 'border-zinc-200/85 shadow-[0_2px_12px_-6px_rgba(0,0,0,0.05)] hover:border-zinc-300 hover:shadow-[0_24px_48px_-22px_rgba(10,10,14,0.16)]'
      }`}
    >
      {/* Studio Image Framing */}
      <div className="relative overflow-hidden bg-[#EFEFED]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Ver detalles de ${product.model} ${product.storage} ${product.color}`}
          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-zinc-950"
        >
          <OptimizedImage
            src={product.images[0].url}
            alt={product.images[0].alt}
            containerClassName="aspect-[4/3] w-full"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
          />
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/[0.05] to-transparent"
        />
      </div>

      {/* Editorial Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Unboxed Metadata Row */}
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="font-medium">
              {product.condition} · Batería {product.batteryHealth}%
            </span>
            <span
              className={`font-semibold ${
                isReserved ? 'text-amber-700' : 'text-zinc-900'
              }`}
            >
              {product.availability}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-[1.22rem] font-semibold leading-snug tracking-[-0.02em] text-zinc-950">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left transition-colors hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              {product.model}
            </button>
          </h3>

          <div className="mt-2 flex items-center gap-2 text-sm text-zinc-600">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 shrink-0 rounded-full border border-black/15 ring-1 ring-black/5"
              style={{ backgroundColor: product.colorHex }}
            />
            <span className="truncate">
              {product.storage} · {product.color}
            </span>
          </div>
        </div>

        {/* Pricing & Compact Proportional Actions */}
        <div className="mt-5 border-t border-zinc-100 pt-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-display text-[1.32rem] font-semibold tracking-[-0.02em] text-zinc-950 tabular-nums">
                {formatPriceUSD(product.priceUSD)}
              </span>
              <span className="ml-2 text-[11px] text-zinc-500">
                · {product.warrantyMonths}m gar.
              </span>
            </div>

            <button
              type="button"
              disabled={disableCompareAdd}
              aria-pressed={isCompared}
              onClick={() => onToggleCompare(product)}
              title={
                disableCompareAdd
                  ? 'Máximo 3 equipos en comparativa'
                  : 'Seleccionar para comparar'
              }
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 ${
                isCompared
                  ? 'border-zinc-950 bg-zinc-950 text-white'
                  : disableCompareAdd
                  ? 'cursor-not-allowed border-zinc-200 bg-zinc-50 text-zinc-400'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950'
              }`}
            >
              {isCompared ? (
                <>
                  <Check className="h-3 w-3" aria-hidden="true" />
                  <span>Comparando</span>
                </>
              ) : (
                <>
                  <Scale className="h-3 w-3" aria-hidden="true" />
                  <span>Comparar</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white whitespace-nowrap transition-all duration-150 hover:bg-zinc-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ver detalles</span>
            </button>

            <a
              href={buildWhatsAppProductUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por WhatsApp sobre ${product.model} ${product.storage}`}
              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 text-xs font-semibold text-zinc-800 whitespace-nowrap transition-all duration-150 hover:border-zinc-400 hover:bg-white hover:text-zinc-950 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
