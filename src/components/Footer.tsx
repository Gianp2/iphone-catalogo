import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppGeneralUrl } from '../config/storeConfig';

interface FooterProps {
  hasCompareBar?: boolean;
}

export function Footer({ hasCompareBar = false }: FooterProps) {
  return (
    <footer
      id="contacto"
      className={`bg-[#000000] pt-7 text-zinc-300 sm:pt-8 ${
        hasCompareBar ? 'pb-20' : 'pb-6 sm:pb-7'
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="flex flex-col items-center gap-3.5">
          <a
            href="#inicio"
            className="font-display text-lg font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-85"
          >
            {STORE_CONFIG.brandFullName}
          </a>

          {/* Essential buttons & icons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-4 text-xs font-semibold text-zinc-950 whitespace-nowrap transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#catalogo"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Ver catálogo</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${STORE_CONFIG.instagramHandle}`}
                title={`Instagram ${STORE_CONFIG.instagramHandle}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${STORE_CONFIG.email}`}
                aria-label={`Enviar email a ${STORE_CONFIG.email}`}
                title={STORE_CONFIG.email}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Teléfono ${STORE_CONFIG.whatsappDisplay}`}
                title={STORE_CONFIG.whatsappDisplay}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-white/10 pt-4 text-center">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} {STORE_CONFIG.brandFullName}. Todos los derechos reservados.
          </p>
          <a href="#admin" className="inline-block mt-3 text-xs text-zinc-500 hover:text-white">Administración</a>
        </div>
      </div>
    </footer>
  );
}
