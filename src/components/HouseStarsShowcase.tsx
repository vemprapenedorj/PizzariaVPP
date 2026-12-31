import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOUSE_STARS } from '../data/trattoriaData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const HouseStarsShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.star-card', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.stars-rail-wrap',
            start: 'top 82%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const scrollRail = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.78, 720);
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section
      id="estrelas"
      ref={sectionRef}
      className="bg-[#FBF6EC] py-20 sm:py-28 text-[#1F1A17] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho editorial estilo Bráz + Pink Mamma */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#C13622]">
              Estrelas da La Divina
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06] tracking-[-0.015em]">
              Os pratos que fazem a mesa <em className="italic text-[#C13622]">pedir bis.</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5D5248]">
              Das entradas servidas quentes do forno a lenha às pizzas de assinatura, massas frescas
              e sobremesas clássicas de cantina italiana.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Ver pratos anteriores"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#F2E8D5] text-[#1F1A17] transition hover:border-[#1F1A17] hover:bg-[#1F1A17] hover:text-[#FBF6EC] cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Ver próximos pratos"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFD3BE] bg-[#F2E8D5] text-[#1F1A17] transition hover:border-[#1F1A17] hover:bg-[#1F1A17] hover:text-[#FBF6EC] cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Vitrine fotográfica horizontal de retratos 4:5 */}
      <div className="stars-rail-wrap mt-10 sm:mt-12">
        <div
          ref={railRef}
          className="no-scrollbar flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth px-5 sm:px-8 lg:px-10 pb-4 snap-x snap-mandatory"
        >
          {HOUSE_STARS.map((star) => (
            <article
              key={star.id}
              className="star-card group w-[275px] sm:w-[320px] lg:w-[340px] shrink-0 snap-start flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#E7DAC2]">
                <img
                  src={star.image}
                  alt={star.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FBF6EC]/95 px-3 py-1 font-poster text-[11px] uppercase tracking-[0.16em] text-[#173526] shadow-sm">
                  {star.categoryLabel}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-editorial text-2xl text-[#1F1A17] leading-snug">
                  {star.title}
                </h3>
                <span className="shrink-0 font-semibold text-sm text-[#C13622] tabular-nums">
                  R$ {star.price}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5D5248]">{star.caption}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl px-5 sm:px-8 lg:px-10 flex justify-end">
        <a
          href="#cardapio"
          className="inline-flex items-center gap-2 font-poster text-sm uppercase tracking-[0.16em] text-[#173526] underline underline-offset-8 decoration-[#C13622] transition hover:text-[#C13622]"
        >
          Ver todos os 34 itens do cardápio completo
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};
