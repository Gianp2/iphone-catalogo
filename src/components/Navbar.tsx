import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppGeneralUrl } from '../config/storeConfig';
import { useScrollLock } from '../hooks/useScrollLock';

const NAV_LINKS = [
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Destacados', href: '#destacados' },
  { label: 'Plan canje', href: '#canje' },
  { label: 'Garantía', href: '#garantia' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    window.location.hash = href;
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.05] bg-[#000000]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#inicio"
            className="font-display text-[1.05rem] font-semibold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {STORE_CONFIG.brandWordmark}
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-4 lg:gap-7 text-[13px] font-medium text-zinc-400"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white/70 after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single compact action on desktop / Minimalist hamburger on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:border-white/30 hover:bg-white/[0.12] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Consultar</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-200 transition-colors hover:bg-white/10 hover:text-white lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {menuOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 touch-none overscroll-none bg-black/75 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(84vw,20.5rem)] flex-col justify-between overscroll-contain overflow-y-auto border-l border-white/10 bg-[#08080A]/95 backdrop-blur-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                  <span className="font-display text-base font-semibold tracking-[-0.02em] text-white">
                    {STORE_CONFIG.brandFullName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Cerrar menú"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1" aria-label="Menú móvil">
                  {NAV_LINKS.map((link, index) => (
                    <motion.button
                      key={link.href}
                      type="button"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + index * 0.035, duration: 0.2 }}
                      onClick={() => handleNavClick(link.href)}
                      className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2.5 text-left font-display text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    </motion.button>
                  ))}
                </nav>
              </div>

              <div className="border-t border-white/[0.08] pt-4">
                <a
                  href={buildWhatsAppGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-white px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
