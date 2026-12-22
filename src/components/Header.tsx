import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, buildWhatsAppUrl } from '../lib/constants';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const whatsappHref = buildWhatsAppUrl(
    'Olá, IMPERIUM CAR! Gostaria de solicitar um atendimento de lavagem móvel a domicílio.'
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'border-white/15 bg-[#0B0B0C]/98 shadow-lg shadow-black/25 backdrop-blur-md'
          : 'border-white/10 bg-[#0B0B0C]/92 backdrop-blur-md'
      }`}
    >
      {/* Accessibility skip link */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[60] focus:bg-[#C5A25D] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0B0B0C] focus:outline-none"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:gap-6 sm:px-6 lg:gap-8 lg:px-10 2xl:max-w-[1440px]">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          onClick={() => setMobileMenuOpen(false)}
          className="shrink-0 whitespace-nowrap font-display text-[15px] font-semibold tracking-[0.14em] text-white transition-colors duration-200 hover:text-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0B0C] sm:text-lg sm:tracking-[0.18em] xl:text-xl xl:tracking-[0.2em]"
        >
          IMPERIUM CAR
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-[13px] font-medium text-neutral-300 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0B0C] xl:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap border border-[#C5A25D] bg-[#C5A25D] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#0B0B0C] uppercase transition-colors duration-200 hover:bg-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] sm:inline-flex xl:px-5 xl:text-xs"
          >
            Solicitar Atendimento
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-movel"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-neutral-200 transition-colors duration-200 hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          id="menu-movel"
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-[#0B0B0C] pb-[max(1rem,env(safe-area-inset-bottom))] sm:max-h-[calc(100svh-5rem)] lg:hidden"
        >
          <nav aria-label="Navegação móvel" className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6 sm:py-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-12 items-center border-b border-white/10 text-base font-medium text-neutral-200 transition-colors duration-200 hover:text-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A25D]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center bg-[#C5A25D] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] uppercase transition-colors duration-200 hover:bg-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] sm:hidden"
            >
              Solicitar Atendimento
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
