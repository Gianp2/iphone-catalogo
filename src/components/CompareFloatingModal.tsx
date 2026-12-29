import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Scale,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppProductUrl, formatPriceUSD } from '../config/storeConfig';
import { IPhoneProduct } from '../types/iphone';
import { OptimizedImage } from './OptimizedImage';

interface CompareFloatingModalProps {
  products: IPhoneProduct[];
  onRemoveProduct: (productId: string) => void;
  onClearAll: () => void;
  onInspectProduct: (product: IPhoneProduct) => void;
}

export function CompareFloatingModal({
  products,
  onRemoveProduct,
  onClearAll,
  onInspectProduct,
}: CompareFloatingModalProps) {
  const [isMinimized, setIsMinimized] = useState(true);

  // Al alcanzar al menos 2 equipos por primera vez, se despliega automáticamente
  useEffect(() => {
    if (products.length < 2) {
      setIsMinimized(true);
    }
  }, [products.length]);

  if (products.length === 0) return null;

  const showComparisonModal = products.length >= 2 && !isMinimized;

  return (
    <AnimatePresence mode="wait">
      {showComparisonModal ? (
        <motion.aside
          key="compare-floating-modal"
          aria-label="Comparador de iPhones lado a lado"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-3 z-40 mx-auto flex max-h-[78dvh] max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.35)] sm:right-6 md:bottom-6 sm:left-6"
        >
          {/* Floating Modal Header */}
          <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-zinc-50/90 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-white">
                <Scale className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950 sm:text-base">
                  Comparativa técnica ({products.length}/3)
                </h3>
                <p className="text-[11px] text-zinc-500">
                  Especificaciones lado a lado
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsMinimized(true)}
                aria-label="Minimizar comparador"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950"
              >
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Minimizar</span>
              </button>

              <button
                type="button"
                onClick={onClearAll}
                aria-label="Cerrar y limpiar comparación"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Limpiar</span>
              </button>
            </div>
          </div>

          {/* Scrollable Side-by-Side Comparison Grid */}
          <div className="overscroll-contain overflow-auto p-4 sm:p-6">
            <div className="min-w-[540px]">
              {/* Top Product Identity Row */}
              <div
                className="grid gap-4"
                style={{
                  gridTemplateColumns: `9.5rem repeat(${products.length}, minmax(0, 1fr))`,
                }}
              >
                <div className="flex items-end pb-2 text-xs font-medium text-zinc-500">
                  Equipo
                </div>

                {products.map((item) => (
                  <div
                    key={item.id}
                    className="relative flex flex-col rounded-xl border border-zinc-200 bg-zinc-50/70 p-3"
                  >
                    <button
                      type="button"
                      onClick={() => onRemoveProduct(item.id)}
                      aria-label={`Quitar ${item.model} de la comparación`}
                      className="absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-zinc-500 shadow-xs transition-colors hover:bg-zinc-950 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <div className="overflow-hidden rounded-lg bg-[#EFEFED]">
                      <OptimizedImage
                        src={item.images[0].url}
                        alt={item.images[0].alt}
                        containerClassName="aspect-[4/3] w-full"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(item)}
                      className="mt-2.5 text-left font-display text-sm font-semibold text-zinc-950 hover:underline"
                    >
                      {item.model}
                    </button>
                    <span className="mt-0.5 font-display text-base font-semibold text-zinc-950 tabular-nums">
                      {formatPriceUSD(item.priceUSD)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Spec Rows */}
              <div className="mt-4 divide-y divide-zinc-200/80 border-t border-zinc-200 text-xs">
                <CompareRow label="Estado" products={products}>
                  {(item) => (
                    <span className="font-medium text-zinc-900">
                      {item.condition} · {item.availability}
                    </span>
                  )}
                </CompareRow>

                <CompareRow label="Almacenamiento" products={products} striped>
                  {(item) => (
                    <span className="font-mono font-medium text-zinc-900">
                      {item.storage}
                    </span>
                  )}
                </CompareRow>

                <CompareRow label="Salud batería" products={products}>
                  {(item) => (
                    <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                      {item.batteryHealth}%
                    </span>
                  )}
                </CompareRow>

                <CompareRow label="Color" products={products} striped>
                  {(item) => (
                    <span className="inline-flex items-center gap-2 text-zinc-800">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-black/20"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <span>{item.color}</span>
                    </span>
                  )}
                </CompareRow>

                <CompareRow label="Pantalla" products={products}>
                  {(item) => <span className="text-zinc-700">{item.specs.display}</span>}
                </CompareRow>

                <CompareRow label="Procesador" products={products} striped>
                  {(item) => <span className="text-zinc-700">{item.specs.chip}</span>}
                </CompareRow>

                <CompareRow label="Cámaras" products={products}>
                  {(item) => <span className="text-zinc-700">{item.specs.camera}</span>}
                </CompareRow>

                <CompareRow label="Garantía" products={products} striped>
                  {(item) => (
                    <span className="font-medium text-zinc-900">
                      {item.warrantyMonths} meses
                    </span>
                  )}
                </CompareRow>

                {/* Action Row */}
                <div
                  className="grid items-center gap-4 pt-4"
                  style={{
                    gridTemplateColumns: `9.5rem repeat(${products.length}, minmax(0, 1fr))`,
                  }}
                >
                  <div className="font-medium text-zinc-500">Consulta directa</div>
                  {products.map((item) => (
                    <div key={item.id}>
                      <a
                        href={buildWhatsAppProductUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-zinc-800"
                      >
                        <span>WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : (
        /* Compact Floating Dock Bar (when 1 selected or minimized) */
        <motion.div
          key="compare-floating-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-3 z-40 mx-auto flex max-w-lg items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#121215]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md sm:right-6 md:bottom-6 sm:left-auto"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Scale className="h-4 w-4 shrink-0 text-zinc-300" aria-hidden="true" />
            <p className="truncate text-xs font-medium text-zinc-200">
              {products.length === 1
                ? `${products[0].model} seleccionado · Elegí 1 más para comparar`
                : `${products.length} equipos listos para comparar`}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {products.length >= 2 && (
              <button
                type="button"
                onClick={() => setIsMinimized(false)}
                className="inline-flex h-9 items-center gap-1 rounded-xl bg-white px-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <span>Comparar</span>
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onClearAll}
              aria-label="Limpiar selección de comparación"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CompareRowProps {
  label: string;
  products: IPhoneProduct[];
  striped?: boolean;
  children: (product: IPhoneProduct) => React.ReactNode;
}

function CompareRow({ label, products, striped = false, children }: CompareRowProps) {
  return (
    <div
      className={`grid items-center gap-4 px-2 py-3 ${
        striped ? 'bg-zinc-50/80' : 'bg-white'
      }`}
      style={{
        gridTemplateColumns: `9.5rem repeat(${products.length}, minmax(0, 1fr))`,
      }}
    >
      <div className="font-medium text-zinc-500">{label}</div>
      {products.map((item) => (
        <div key={item.id} className="leading-snug">
          {children(item)}
        </div>
      ))}
    </div>
  );
}
