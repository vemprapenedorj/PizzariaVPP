import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_TOKENS } from '../data/trattoriaData';

export const TriplettaMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const track = [...MARQUEE_TOKENS, ...MARQUEE_TOKENS];

  return (
    <section
      aria-label="Destaques da cozinha La Divina"
      className="relative overflow-hidden border-y border-[#11271C] bg-[#173526] py-6 sm:py-8 text-[#D8E2C8]"
    >
      <div className="animate-ribbon items-center gap-8 sm:gap-12" data-paused={paused}>
        {track.map((item, idx) => (
          <div key={`${item.text}-${idx}`} className="flex items-center gap-6 sm:gap-10 shrink-0">
            <span className="font-poster text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-[0.03em] text-[#D8E2C8]">
              {item.text}
            </span>
            <div className="h-12 w-20 sm:h-16 sm:w-28 overflow-hidden rounded-full border-2 border-[#D8E2C8]/40 bg-[#1E1916] shrink-0">
              <img
                src={item.thumb}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Controle acessível para pausar movimento contínuo */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Retomar faixa em movimento' : 'Pausar faixa em movimento'}
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D8E2C8]/35 bg-[#173526]/90 text-[#D8E2C8] backdrop-blur-sm transition hover:bg-[#D8E2C8] hover:text-[#173526] cursor-pointer"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </section>
  );
};
