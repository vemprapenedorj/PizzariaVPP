import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CRAFT_CHAPTERS } from '../data/trattoriaData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const CraftStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const chapters = gsap.utils.toArray<HTMLElement>('.craft-chapter-trigger');
        chapters.forEach((el, index) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="oficio"
      ref={sectionRef}
      className="relative bg-[#173526] py-20 sm:py-28 text-[#FBF6EC]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Manifesto curto estilo Família Bráz */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#D8E2C8]">
              Fatto in Casa · O Ofício em 4 Tempos
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06]">
              Uma pizza leve começa <em className="italic text-[#F2D5B8]">dois dias antes</em> de
              acender o forno.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base leading-relaxed text-[#FBF6EC]/80">
            Respeitamos o relógio da fermentação natural e o calor da lenha para entregar um jantar
            de trattoria autêntica no clima de montanha de Penedo.
          </p>
        </div>

        {/* Narrativa Sticky no Desktop + Empilhamento fotográfico rico no Mobile */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna Esquerda: 4 capítulos que ativam a foto no scroll */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-0">
            {CRAFT_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={chapter.step}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`craft-chapter-trigger rounded-lg border p-6 sm:p-8 transition duration-300 lg:mb-6 cursor-pointer ${
                    isActive
                      ? 'border-[#D8E2C8]/50 bg-white/[0.08]'
                      : 'border-white/10 bg-white/[0.02] opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-poster text-3xl sm:text-4xl font-semibold text-[#F2D5B8] tabular-nums">
                      {chapter.metric}
                    </span>
                    <span className="font-editorial text-lg italic text-[#D8E2C8]/75">
                      Passo {chapter.step}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-normal text-[#FBF6EC]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-medium text-[#D8E2C8]">
                    {chapter.summary}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#FBF6EC]/75">{chapter.detail}</p>

                  {/* Foto visível no mobile/tablet dentro do capítulo */}
                  <div className="mt-5 overflow-hidden rounded-md lg:hidden">
                    <img
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Coluna Direita Sticky no Desktop: Fotografia viva trocando suavemente */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/15 bg-[#1E1916] shadow-2xl">
              {CRAFT_CHAPTERS.map((chapter, idx) => (
                <img
                  key={chapter.step}
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1916]/95 via-[#1E1916]/55 to-transparent p-7">
                <span className="font-poster text-xs uppercase tracking-[0.22em] text-[#D8E2C8]">
                  {CRAFT_CHAPTERS[activeIndex].step} / 04 · {CRAFT_CHAPTERS[activeIndex].metric}
                </span>
                <p className="mt-1.5 font-editorial text-2xl text-[#FBF6EC]">
                  {CRAFT_CHAPTERS[activeIndex].title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
