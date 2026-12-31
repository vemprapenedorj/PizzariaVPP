import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { buildWhatsAppUrl, HERO_MEDIA, RESTAURANT_INFO } from '../data/trattoriaData';

gsap.registerPlugin(useGSAP);

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-bg-img',
          { scale: 1.07 },
          { scale: 1, duration: 1.25, ease: 'power2.out' },
          0
        )
          .from(
            '.hero-stagger',
            {
              y: 26,
              opacity: 0,
              duration: 0.78,
              stagger: 0.09,
              clearProps: 'transform,opacity',
            },
            0.12
          )
          .from(
            '.hero-card-float',
            {
              y: 34,
              opacity: 0,
              duration: 0.85,
              stagger: 0.14,
              clearProps: 'transform,opacity',
            },
            0.35
          );
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      id="topo"
      ref={heroRef}
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-[#1E1916] pt-24 text-[#FBF6EC]"
    >
      {/* Fotografia principal full-bleed */}
      <img
        src={HERO_MEDIA.mainPizza}
        alt="Pizza artesanal assada no forno a lenha na La Divina Pizza e Trattoria em Penedo"
        fetchPriority="high"
        className="hero-bg-img absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E1916]/90 via-[#1E1916]/65 to-[#1E1916]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1916] via-transparent to-[#1E1916]/40" />

      {/* Conteúdo principal do Hero */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-20">
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-[#D8E2C8]/30 bg-[#173526]/80 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#C13622]" />
            <span className="font-poster text-xs uppercase tracking-[0.2em] text-[#D8E2C8]">
              Avenida das Mangueiras · Penedo, RJ
            </span>
          </div>

          <h1 className="hero-stagger font-editorial text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.03] tracking-[-0.02em] text-[#FBF6EC]">
            Forno a lenha a 450&nbsp;°C, massa descansada por{' '}
            <em className="italic text-[#F2D5B8]">48 horas.</em>
          </h1>

          <p className="hero-stagger max-w-xl text-base sm:text-lg leading-relaxed text-[#FBF6EC]/85">
            Pizzas artesanais de farinha italiana Tipo 00, antipasti para dividir, massas frescas de
            trattoria e uma adega pensada para noites sem pressa no salão ou no deck ao ar livre.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#reservas"
              className="inline-flex items-center gap-2 rounded-full bg-[#C13622] px-7 py-4 text-sm font-semibold text-[#FBF6EC] shadow-lg shadow-black/25 transition duration-200 hover:bg-[#9E2A19] active:scale-[0.98]"
            >
              Reservar mesa no salão ou deck
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#cardapio"
              className="inline-flex items-center gap-2 rounded-full border border-[#FBF6EC]/45 bg-[#1E1916]/45 px-7 py-4 text-sm font-medium text-[#FBF6EC] backdrop-blur-sm transition duration-200 hover:bg-[#FBF6EC] hover:text-[#1F1A17]"
            >
              Explorar cardápio completo
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Composição fotográfica em camadas no desktop (inspiração Bráz + editorial vivo) */}
        <div className="hidden lg:col-span-5 lg:grid grid-cols-12 gap-4 items-end">
          <div className="hero-card-float col-span-7 overflow-hidden rounded-lg border border-white/15 bg-[#1E1916] shadow-2xl">
            <img
              src={HERO_MEDIA.ovenInset}
              alt="Borda alveolada dourada no forno a lenha"
              className="aspect-[4/5] w-full object-cover transition duration-500 hover:scale-[1.04]"
            />
          </div>
          <div className="hero-card-float col-span-5 space-y-4">
            <div className="overflow-hidden rounded-lg border border-white/15 bg-[#1E1916] shadow-2xl">
              <img
                src={HERO_MEDIA.diningInset}
                alt="Ambiente iluminado da La Divina Trattoria"
                className="aspect-[3/4] w-full object-cover transition duration-500 hover:scale-[1.04]"
              />
            </div>
            <a
              href={buildWhatsAppUrl('Olá, La Divina! Gostaria de verificar mesas disponíveis para hoje.')}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-[#D8E2C8]/25 bg-[#173526]/95 p-4 transition hover:bg-[#1E4431]"
            >
              <p className="font-poster text-xs uppercase tracking-[0.18em] text-[#D8E2C8]">
                Atendimento direto
              </p>
              <p className="mt-1 font-editorial text-lg text-[#FBF6EC]">
                Confirme sua mesa pelo WhatsApp em minutos →
              </p>
            </a>
          </div>
        </div>
      </div>

      {/* Barra de visita ancorada na base da 1ª dobra */}
      <div className="relative z-10 border-t border-white/15 bg-[#1E1916]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3 py-4 sm:pr-6 text-xs sm:text-sm text-[#FBF6EC]/90">
            <MapPin className="h-4 w-4 shrink-0 text-[#E07A5F]" />
            <span>{RESTAURANT_INFO.addressShort}</span>
          </div>
          <div className="flex items-center gap-3 py-4 sm:px-6 text-xs sm:text-sm text-[#FBF6EC]/90">
            <Clock className="h-4 w-4 shrink-0 text-[#E07A5F]" />
            <span>{RESTAURANT_INFO.hoursShort}</span>
          </div>
          <div className="flex items-center gap-3 py-4 sm:pl-6 text-xs sm:text-sm text-[#FBF6EC]/90">
            <Star className="h-4 w-4 shrink-0 fill-[#E07A5F] text-[#E07A5F]" />
            <span>
              <strong className="font-semibold text-white">{RESTAURANT_INFO.rating}</strong> ·{' '}
              {RESTAURANT_INFO.reviewCount}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
