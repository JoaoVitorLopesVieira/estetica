import { ArrowDown } from 'lucide-react';
import { IMAGES, LOCATION_DISPLAY, buildWhatsAppUrl } from '../lib/constants';
import { ImageWithFallback } from './ImageWithFallback';
import { WhatsAppIcon } from './WhatsAppButton';

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, IMPERIUM CAR! Gostaria de solicitar um atendimento de lavagem móvel a domicílio em Arinos/MG.'
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] max-h-[1080px] items-center overflow-hidden bg-[#0B0B0C] pt-16 text-white sm:pt-20"
    >
      {/* Background Automotive Photography */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={IMAGES.hero}
          alt="Veículo escuro limpo em estúdio de estética automotiva com iluminação linear"
          width={1600}
          height={900}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-[70%_center]"
        />
        {/* Measured scrim ensuring crisp WCAG AA contrast across mobile and desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/95 via-[#0B0B0C]/80 to-[#0B0B0C]/45 sm:via-[#0B0B0C]/75 sm:to-[#0B0B0C]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/50"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-28 2xl:max-w-[1440px]">
        <div className="max-w-2xl">
          <p className="font-display text-xs tracking-[0.22em] text-[#D7BE85] uppercase sm:text-sm sm:tracking-[0.26em]">
            Imperium Car
          </p>

          <h1 className="mt-4 font-sans text-[clamp(1.875rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-white sm:mt-5">
            Seu carro merece um cuidado de verdade.
          </h1>

          <div aria-hidden="true" className="mt-6 h-px w-14 bg-[#C5A25D] sm:mt-7 sm:w-16" />

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-neutral-200 sm:mt-7 sm:text-lg">
            Há mais de 6 anos oferecendo cuidado, qualidade e excelência em lavagem automotiva.
            Levamos nossos serviços até você, com toda a praticidade da lavagem móvel a domicílio em
            Arinos e região.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap border border-[#C5A25D] bg-[#C5A25D] px-5 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-[#0B0B0C] uppercase transition-colors duration-200 hover:bg-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.14em]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Solicitar Atendimento</span>
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap border border-white/30 bg-transparent px-5 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-white uppercase transition-colors duration-200 hover:border-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.14em]"
            >
              <span>Conhecer Nossos Serviços</span>
              <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Unboxed quiet metadata strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/15 pt-5 text-xs tracking-[0.03em] text-neutral-300 sm:mt-12 sm:gap-x-4 sm:pt-6 sm:text-sm sm:tracking-[0.04em]">
            <span>{LOCATION_DISPLAY}</span>
            <span aria-hidden="true" className="text-[#C5A25D]">
              ·
            </span>
            <span className="tabular-nums">Mais de 6 anos de experiência</span>
            <span aria-hidden="true" className="hidden text-[#C5A25D] min-[420px]:inline">
              ·
            </span>
            <span>Lavagem móvel a domicílio</span>
          </div>
        </div>
      </div>
    </section>
  );
}
