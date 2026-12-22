import {
  ArrowUpRight,
  Award,
  Brush,
  Car,
  Gauge,
  Handshake,
  Instagram,
  Layers,
  MapPin,
  ShieldCheck,
  Sofa,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  DIFFERENTIALS,
  IMAGES,
  IMPORTANCE_POINTS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_DISPLAY,
  MOBILE_STEPS,
  NAV_ITEMS,
  SERVICES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../lib/constants';
import { ImageWithFallback } from './ImageWithFallback';
import { WhatsAppIcon } from './WhatsAppButton';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="scroll-mt-16 bg-[#FAFAFA] py-16 text-[#111113] sm:scroll-mt-20 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8F6F31] uppercase">
              Sobre a Imperium Car
            </p>
            <h2 className="mt-3.5 font-sans text-[clamp(1.625rem,3.2vw,2.5rem)] leading-[1.15] font-semibold tracking-tight text-[#111113] sm:mt-4">
              Mais que uma lavagem, um cuidado com seu patrimônio.
            </h2>

            <div aria-hidden="true" className="mt-5 h-px w-14 bg-[#C5A25D] sm:mt-6" />

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#3F3F46] sm:mt-7 sm:space-y-5 sm:text-base">
              <p>
                Na IMPERIUM CAR, entendemos que seu veículo representa muito mais do que um meio de
                transporte. Ele faz parte da sua rotina, do seu conforto e das suas conquistas.
              </p>
              <p>
                Com mais de 6 anos de experiência, trabalhamos com dedicação, responsabilidade e
                atenção aos detalhes para proporcionar uma experiência de cuidado automotivo
                diferenciada.
              </p>
              <p>
                Nosso compromisso é entregar qualidade, praticidade e satisfação em cada
                atendimento.
              </p>
              <p>
                Atendemos em Arinos/MG com lavagem móvel a domicílio, levando o cuidado automotivo
                até onde você estiver.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 border-t border-black/10 pt-7 sm:mt-10 sm:gap-8 sm:pt-8">
              <div>
                <p className="font-sans text-[clamp(1.5rem,3vw,1.875rem)] font-semibold tracking-tight text-[#111113] tabular-nums">
                  +6 anos
                </p>
                <p className="mt-1 text-xs leading-snug text-[#52525B] sm:text-sm">
                  de experiência no mercado
                </p>
              </div>
              <div>
                <p className="font-sans text-[clamp(1.5rem,3vw,1.875rem)] font-semibold tracking-tight text-[#111113]">
                  100% móvel
                </p>
                <p className="mt-1 text-xs leading-snug text-[#52525B] sm:text-sm">
                  atendimento em Arinos/MG
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden border border-black/10 bg-[#E4E4E7]">
              <ImageWithFallback
                src={IMAGES.about}
                alt="Capô de veículo escuro recém-lavado com gotículas de água e brilho limpo em ambiente residencial"
                width={1200}
                height={900}
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ImportanceSection() {
  return (
    <section
      id="importancia"
      className="scroll-mt-16 border-y border-white/10 bg-[#0E0E10] py-16 text-white sm:scroll-mt-20 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D7BE85] uppercase">
            A Importância da Lavagem Automotiva
          </p>
          <h2 className="mt-3.5 font-sans text-[clamp(1.625rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-tight text-white sm:mt-4">
            Cuidar do seu carro não é luxo. É preservação.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-300 sm:mt-5 sm:text-base">
            Manter a limpeza automotiva em dia vai muito além da estética: protege o veículo contra
            desgastes do cotidiano, promove um ambiente mais higiênico e preserva o valor do seu
            patrimônio ao longo do tempo.
          </p>
        </div>

        {/* Hairline Architectural Grid: 1 col mobile, 2 cols tablet (601px+), 3 cols desktop */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-white/12 bg-white/12 sm:mt-14 min-[601px]:grid-cols-2 lg:grid-cols-3">
          {IMPORTANCE_POINTS.map((point) => (
            <article
              key={point.number}
              className="flex flex-col justify-between bg-[#121215] p-6 transition-colors duration-200 hover:bg-[#17171B] sm:p-8 lg:p-10"
            >
              <div>
                <span className="font-display text-sm tracking-[0.18em] text-[#C5A25D] tabular-nums">
                  {point.number}.
                </span>
                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-white sm:mt-4 sm:text-xl">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:mt-3 sm:text-[15px]">
                  {point.description}
                </p>
              </div>
            </article>
          ))}

          {/* Closing Quote Panel */}
          <div className="flex flex-col justify-between bg-[#18150F] p-6 sm:p-8 lg:p-10">
            <div aria-hidden="true" className="h-px w-12 bg-[#C5A25D]" />
            <blockquote className="mt-6 text-base leading-relaxed font-medium text-[#F5EFE2] sm:mt-8 sm:text-lg">
              “Seu veículo merece atenção, cuidado e profissionais que valorizam cada detalhe.”
            </blockquote>
            <p className="mt-5 font-display text-xs tracking-[0.2em] text-[#D7BE85] uppercase sm:mt-6">
              Imperium Car
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICE_ICON_MAP = {
  shield: ShieldCheck,
  sofa: Sofa,
  brush: Brush,
  layers: Layers,
  gauge: Gauge,
  sun: Sun,
} as const;

export function ServicesSection() {
  const scheduleHref = buildWhatsAppUrl(
    'Olá, IMPERIUM CAR! Gostaria de agendar meu atendimento de cuidados automotivos a domicílio em Arinos/MG.'
  );

  return (
    <section
      id="servicos"
      className="scroll-mt-16 bg-white py-16 text-[#111113] sm:scroll-mt-20 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8F6F31] uppercase">
            Nossos Serviços Automotivos
          </p>
          <h2 className="mt-3.5 font-sans text-[clamp(1.625rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-tight text-[#111113] sm:mt-4">
            Cuidado completo para seu veículo.
          </h2>
          <div aria-hidden="true" className="mt-5 h-px w-14 bg-[#C5A25D] sm:mt-6" />
          <p className="mt-5 text-[15px] leading-relaxed text-[#3F3F46] sm:mt-6 sm:text-base">
            Da limpeza à revitalização, oferecemos serviços especializados para preservar a beleza, a
            conservação e o conforto do seu veículo. Levamos qualidade e praticidade até você, com
            nosso atendimento móvel a domicílio em Arinos/MG.
          </p>
        </div>

        {/* Responsive Grid: 1 col mobile (<=600px), 2 cols tablet (601-900px+), 3 cols desktop (1024px+) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 min-[601px]:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden border border-black/10 bg-[#FAFAFA] transition-colors duration-200 hover:border-[#C5A25D]/70"
              >
                <div className="relative overflow-hidden bg-[#161618]">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  {service.isComparison && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-white/95 uppercase"
                    >
                      <span>Antes</span>
                      <span>Depois</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#8F6F31] tabular-nums">
                        {service.index}.
                      </span>
                      <Icon
                        className="h-[18px] w-[18px] shrink-0 text-[#9C7B37]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3.5 text-lg font-semibold leading-snug tracking-tight text-[#111113] sm:mt-4 sm:text-[19px]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:mt-3 sm:text-[14.5px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-black/10 pt-5 sm:mt-7">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap border border-[#111113] bg-[#111113] px-4 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors duration-200 hover:border-[#C5A25D] hover:bg-[#C5A25D] hover:text-[#0B0B0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 sm:min-h-11 sm:px-5 sm:text-xs sm:tracking-[0.12em]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Solicitar Orçamento</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-left text-xs text-[#71717A] sm:text-right">
          Imagens ilustrativas representativas dos procedimentos automotivos oferecidos.
        </p>

        {/* Closing Highlight Callout */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-[#111113] bg-[#0E0E10] p-6 text-white sm:mt-14 sm:gap-8 sm:p-8 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <h3 className="font-sans text-[clamp(1.375rem,2.6vw,2rem)] leading-tight font-semibold tracking-tight text-white">
              Seu carro merece um cuidado completo!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Mais de 6 anos de experiência, atenção aos detalhes e a comodidade de receber nossos
              serviços onde você estiver.
            </p>
          </div>

          <a
            href={scheduleHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border border-[#C5A25D] bg-[#C5A25D] px-5 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-[#0B0B0C] uppercase transition-colors duration-200 hover:bg-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E10] sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.14em]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Agendar Meu Atendimento</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const DIFFERENTIAL_ICONS = [Award, MapPin, Sparkles, Handshake] as const;

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="scroll-mt-16 border-y border-black/10 bg-[#F4F4F5] py-16 text-[#111113] sm:scroll-mt-20 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8F6F31] uppercase">
            Nosso Diferencial
          </p>
          <h2 className="mt-3.5 font-sans text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-tight text-[#111113] sm:mt-4">
            Por que escolher a Imperium Car?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border border-black/10 bg-black/10 sm:mt-12 min-[601px]:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = DIFFERENTIAL_ICONS[idx] ?? Car;
            return (
              <div key={item.id} className="bg-white p-6 sm:p-8">
                <Icon className="h-6 w-6 text-[#9C7B37]" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-[#111113] sm:mt-5">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] sm:mt-2.5">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function QualitySection() {
  return (
    <section
      id="qualidade"
      className="scroll-mt-16 bg-[#0B0B0C] py-16 text-white sm:scroll-mt-20 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D7BE85] uppercase">
              Nossa Qualidade
            </p>
            <h2 className="mt-3.5 font-sans text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-tight text-white sm:mt-4">
              Cada detalhe faz a diferença.
            </h2>
          </div>

          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-300 lg:col-span-6 sm:text-base">
            <p>
              Nosso trabalho vai além da aparência. Acreditamos que qualidade está na dedicação, no
              cuidado durante cada etapa e no respeito pelo veículo de cada cliente.
            </p>
            <p>
              Na IMPERIUM CAR, cada atendimento é realizado com atenção e compromisso para entregar
              uma experiência de qualidade.
            </p>
          </div>
        </div>

        <figure className="mt-10 sm:mt-12">
          <div className="overflow-hidden border border-white/12 bg-[#141417]">
            <ImageWithFallback
              src={IMAGES.qualityShowcase}
              alt="Detalhes de acabamento e reflexo limpo na lataria escura de um veículo em ambiente de estúdio"
              width={1600}
              height={900}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-left text-xs text-neutral-400 sm:text-right">
            Imagem ilustrativa representativa do padrão de limpeza e cuidado automotivo.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function MobileServiceSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, IMPERIUM CAR! Gostaria de agendar uma lavagem móvel a domicílio em Arinos/MG.'
  );

  return (
    <section
      id="atendimento"
      className="scroll-mt-16 bg-[#FAFAFA] py-16 text-[#111113] sm:scroll-mt-20 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 2xl:max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8F6F31] uppercase">
              Atendimento Móvel
            </p>
            <h2 className="mt-3.5 font-sans text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-tight text-[#111113] sm:mt-4">
              A qualidade vai até você!
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#3F3F46] sm:mt-5 sm:text-base">
              Chega de perder tempo se deslocando para lavar seu veículo. Com a IMPERIUM CAR, você
              conta com a praticidade de um atendimento móvel em Arinos/MG.
            </p>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#3F3F46] sm:mt-4 sm:text-base">
              Agende seu atendimento e tenha mais comodidade no seu dia a dia.
            </p>

            <div className="mt-7 sm:mt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap border border-[#C5A25D] bg-[#C5A25D] px-5 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-[#0B0B0C] uppercase transition-colors duration-200 hover:bg-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.14em]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Agendar pelo WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-7">
            {MOBILE_STEPS.map((step) => (
              <div
                key={step.number}
                className="grid gap-2.5 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-7"
              >
                <span className="font-display text-sm tracking-[0.18em] text-[#8F6F31] tabular-nums sm:col-span-2">
                  {step.number}.
                </span>
                <h3 className="text-base font-semibold text-[#111113] sm:col-span-4 sm:text-lg">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52525B] sm:col-span-6">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InstagramSection() {
  return (
    <section className="border-t border-white/10 bg-[#121214] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-4 sm:px-6 md:flex-row md:items-center md:gap-8 lg:px-10 2xl:max-w-[1440px]">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D7BE85] uppercase">
            Instagram Oficial
          </p>
          <h2 className="mt-3 font-sans text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-semibold tracking-tight text-white">
            Acompanhe a Imperium Car.
          </h2>
          <p className="mt-3 flex items-center gap-2 text-base text-neutral-300">
            <Instagram className="h-5 w-5 shrink-0 text-[#D7BE85]" aria-hidden="true" />
            <span>{INSTAGRAM_HANDLE}</span>
          </p>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border border-white/30 bg-transparent px-5 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-white uppercase transition-colors duration-200 hover:border-[#C5A25D] hover:bg-[#C5A25D] hover:text-[#0B0B0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121214] sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.14em]"
        >
          <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Seguir no Instagram</span>
        </a>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, IMPERIUM CAR! Gostaria de falar sobre o cuidado automotivo para o meu veículo.'
  );

  return (
    <section
      id="contato"
      className="scroll-mt-16 border-t border-white/10 bg-[#0B0B0C] py-20 text-center text-white sm:scroll-mt-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <div aria-hidden="true" className="mx-auto h-px w-16 bg-[#C5A25D]" />
        <h2 className="mt-7 font-sans text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.1] font-semibold tracking-tight text-white sm:mt-8">
          Seu carro merece o melhor cuidado.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-300 sm:mt-6 sm:text-lg">
          Conte com a experiência e a qualidade da IMPERIUM CAR. Estamos prontos para levar
          praticidade e cuidado automotivo até você.
        </p>

        <div className="mt-9 sm:mt-10">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 whitespace-nowrap border border-[#C5A25D] bg-[#C5A25D] px-5 py-4 text-[11px] font-semibold tracking-[0.1em] text-[#0B0B0C] uppercase transition-colors duration-200 hover:bg-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0C] sm:w-auto sm:gap-3 sm:px-8 sm:text-xs sm:tracking-[0.14em]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Fale Conosco pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, IMPERIUM CAR! Gostaria de mais informações sobre a lavagem móvel a domicílio.'
  );

  return (
    <footer className="border-t border-white/10 bg-[#070708] text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:py-16 lg:px-10 2xl:max-w-[1440px]">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="inline-block font-display text-lg font-semibold tracking-[0.18em] text-white transition-colors duration-200 hover:text-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D] sm:text-xl sm:tracking-[0.2em]"
            >
              IMPERIUM CAR
            </a>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Lavagem móvel a domicílio.
            </p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-400">{LOCATION_DISPLAY}.</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Navegação
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-9 items-center transition-colors duration-200 hover:text-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Contato
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 transition-colors duration-200 hover:text-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#C5A25D]" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 transition-colors duration-200 hover:text-[#D7BE85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A25D]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#C5A25D]" aria-hidden="true" />
                  <span>Instagram: {INSTAGRAM_HANDLE}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-7 text-xs text-neutral-500 sm:mt-14 sm:flex-row sm:items-center sm:pt-8">
          <p>© {new Date().getFullYear()} IMPERIUM CAR. Todos os direitos reservados.</p>
          <p>Lavagem móvel a domicílio em Arinos — MG</p>
        </div>
      </div>
    </footer>
  );
}
