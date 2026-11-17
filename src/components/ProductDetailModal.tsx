import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { buildWhatsAppProductUrl, formatPriceUSD } from '../config/storeConfig';
import { IPhoneProduct } from '../types/iphone';
import { OptimizedImage } from './OptimizedImage';

interface ProductDetailModalProps {
  product: IPhoneProduct | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product?.id]);

  // Cuando el modal está visible, cambia overflow del body a hidden para evitar scroll del fondo
  // y lo revierte limpiamente al cerrar o desmontar.
  useEffect(() => {
    if (!product) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-detail-modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 touch-none overscroll-none bg-black/75 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Dialog Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-white text-zinc-950 shadow-2xl sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 sm:px-7">
              <span className="text-xs font-medium text-zinc-500">
                Ficha técnica · {product.generation} · Catálogo demostrativo
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del equipo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overscroll-contain overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Gallery Left Column */}
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl bg-[#EFEFED]">
                    <OptimizedImage
                      src={
                        product.images[activeImageIndex]?.url ?? product.images[0].url
                      }
                      alt={
                        product.images[activeImageIndex]?.alt ?? product.images[0].alt
                      }
                      priority
                      containerClassName="aspect-[4/3] w-full"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {product.images.length > 1 && (
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {product.images.map((img, idx) => {
                        const isActive = idx === activeImageIndex;
                        return (
                          <button
                            key={img.label + idx}
                            type="button"
                            onClick={() => setActiveImageIndex(idx)}
                            className={`overflow-hidden rounded-xl border text-left transition-all ${
                              isActive
                                ? 'border-zinc-950 ring-1 ring-zinc-950'
                                : 'border-zinc-200 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <OptimizedImage
                              src={img.url}
                              alt={img.alt}
                              containerClassName="aspect-[4/3] w-full"
                              className="h-full w-full object-cover"
                            />
                            <span className="block truncate px-2.5 py-1.5 text-[11px] font-medium text-zinc-700">
                              {img.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Contiguous Details & WhatsApp Module Right Column */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-zinc-600">
                        {product.condition === 'Nuevo'
                          ? 'Nuevo sellado de fábrica'
                          : 'Seminuevo certificado'}
                      </span>
                      <span
                        className={`font-semibold ${
                          product.availability === 'Disponible'
                            ? 'text-zinc-950'
                            : 'text-amber-700'
                        }`}
                      >
                        {product.availability}
                      </span>
                    </div>

                    <h2
                      id="modal-product-title"
                      className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 sm:text-3xl"
                    >
                      {product.model}
                    </h2>

                    <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 tabular-nums">
                      {formatPriceUSD(product.priceUSD)}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {product.summary}
                    </p>

                    {/* Key Attributes Grid */}
                    <dl className="mt-5 grid grid-cols-2 gap-3.5 border-y border-zinc-200 py-4 text-sm">
                      <div>
                        <dt className="text-xs text-zinc-500">Almacenamiento</dt>
                        <dd className="mt-0.5 font-mono font-medium text-zinc-950">
                          {product.storage}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-zinc-500">Color</dt>
                        <dd className="mt-0.5 flex items-center gap-2 font-medium text-zinc-950">
                          <span
                            aria-hidden="true"
                            className="inline-block h-3 w-3 shrink-0 rounded-full border border-black/20"
                            style={{ backgroundColor: product.colorHex }}
                          />
                          <span>{product.color}</span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-zinc-500">Salud de batería</dt>
                        <dd className="mt-0.5 flex items-center gap-1.5 font-mono font-medium text-zinc-950 tabular-nums">
                          <BatteryCharging
                            className="h-4 w-4 text-zinc-700"
                            aria-hidden="true"
                          />
                          <span>{product.batteryHealth}%</span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-zinc-500">Garantía</dt>
                        <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-zinc-950">
                          <ShieldCheck
                            className="h-4 w-4 text-zinc-700"
                            aria-hidden="true"
                          />
                          <span>{product.warrantyMonths} meses</span>
                        </dd>
                      </div>
                    </dl>

                    {/* Technical Specifications */}
                    <div className="mt-5 space-y-2.5 text-xs">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                        <span className="text-zinc-500">Pantalla</span>
                        <span className="font-medium text-zinc-900 sm:text-right">
                          {product.specs.display}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                        <span className="text-zinc-500">Procesador</span>
                        <span className="font-medium text-zinc-900 sm:text-right">
                          {product.specs.chip}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                        <span className="text-zinc-500">Cámaras</span>
                        <span className="font-medium text-zinc-900 sm:text-right">
                          {product.specs.camera}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                        <span className="text-zinc-500">Incluye</span>
                        <span className="font-medium text-zinc-900 sm:text-right">
                          {product.specs.boxContents}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-zinc-100 p-3.5 text-xs leading-relaxed text-zinc-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900"
                        aria-hidden="true"
                      />
                      <span>{product.specs.verificationNote}</span>
                    </div>
                  </div>

                  {/* Desktop WhatsApp CTA */}
                  <div className="mt-6 hidden sm:flex sm:items-center">
                    <a
                      href={buildWhatsAppProductUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 text-xs font-semibold text-white whitespace-nowrap transition-all duration-150 hover:bg-zinc-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                    >
                      <span>Consultar por WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Sticky Bottom WhatsApp Bar */}
            <div className="border-t border-zinc-200 bg-white px-5 py-3 sm:hidden">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] text-zinc-500">
                    Referencia
                  </span>
                  <span className="font-display text-lg font-semibold text-zinc-950 tabular-nums">
                    {formatPriceUSD(product.priceUSD)}
                  </span>
                </div>
                <a
                  href={buildWhatsAppProductUrl(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-zinc-800"
                >
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
