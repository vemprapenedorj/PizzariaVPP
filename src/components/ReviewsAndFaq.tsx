import React, { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { FAQ_ITEMS, GUEST_REVIEWS, RESTAURANT_INFO } from '../data/trattoriaData';

export const ReviewsAndFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FBF6EC] py-20 sm:py-28 text-[#1F1A17]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Prova Social — Avaliações Reais do Salão */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-[#DFD3BE] pb-10">
          <div>
            <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#C13622]">
              Quem Jantou Recomenda
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-normal leading-[1.08]">
              Nota {RESTAURANT_INFO.rating} no Google com{' '}
              <em className="italic text-[#173526]">quem conhece a casa.</em>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-[#DFD3BE] bg-[#F2E8D5] px-5 py-3 self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-[#C13622]" aria-label="5 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#C13622]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#1F1A17] tabular-nums">
              {RESTAURANT_INFO.rating}/5 · {RESTAURANT_INFO.reviewCount}
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {GUEST_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#DFD3BE] bg-[#F2E8D5]/50 p-6"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#C13622]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#C13622]" />
                  ))}
                </div>
                <p className="mt-4 font-editorial text-lg leading-relaxed text-[#1F1A17]">
                  “{review.quote}”
                </p>
              </div>

              <footer className="mt-6 border-t border-[#DFD3BE] pt-4">
                <p className="text-sm font-semibold text-[#1F1A17]">{review.author}</p>
                <p className="text-xs text-[#5D5248]">{review.context}</p>
                <p className="mt-1.5 font-poster text-[11px] uppercase tracking-[0.14em] text-[#173526]">
                  Pediu: {review.dishMentioned}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* FAQ Anti-Objeção */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#DFD3BE] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#C13622]">
              Antes da sua Visita
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight">
              Dúvidas frequentes sobre reserva, forno e cardápio.
            </h3>
            <p className="text-sm leading-relaxed text-[#5D5248]">
              Se tiver qualquer pedido especial (aniversário, restrição alimentar ou grupo maior),
              é só avisar nossa recepção no formulário abaixo.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DFD3BE] border-y border-[#DFD3BE]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                  >
                    <span className="font-editorial text-xl sm:text-2xl text-[#1F1A17] group-hover:text-[#C13622] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5D5248] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C13622]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#5D5248]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
