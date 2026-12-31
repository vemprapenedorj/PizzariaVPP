import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { ATMOSPHERE_GALLERY, buildWhatsAppUrl, EVENT_TIERS } from '../data/trattoriaData';

export const AtmosphereAndEvents: React.FC = () => {
  return (
    <section id="salao" className="bg-[#1E1916] py-20 sm:py-28 text-[#FBF6EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho da Galeria do Salão & Deck */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#E07A5F]">
              O Salão, o Deck &amp; a Adega
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06]">
              Fogo aceso por dentro, brisa da serra <em className="italic text-[#F2D5B8]">no deck.</em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-base leading-relaxed text-[#FBF6EC]/78">
            Um endereço pensado para alongar o jantar na Avenida das Mangueiras: mesas próximas ao
            forno a lenha, deck iluminado sob as árvores e estacionamento próprio para chegar sem
            preocupação.
          </p>
        </div>

        {/* Mosaico Fotográfico Rico (5 fotos) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
          {ATMOSPHERE_GALLERY.map((photo, index) => (
            <div
              key={photo.src}
              className={`group overflow-hidden rounded-lg bg-[#2B2420] ${photo.span} ${
                index < 2 ? 'h-72 sm:h-96' : 'h-64 sm:h-72'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>

        {/* Reservas, Grupos & Eventos Privados (inspiração Pink Mamma + Bráz) */}
        <div className="mt-20 border-t border-white/15 pt-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#D8E2C8]">
                Como Recebemos Você
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-5xl font-normal">
                Mesas a dois, aniversários e eventos no deck
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#FBF6EC]/75">
              Escolha o formato que combina com a sua noite e confirme direto com nossa equipe pelo WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {EVENT_TIERS.map((tier) => (
              <article
                key={tier.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-[#26201C] transition duration-300 hover:-translate-y-0.5 hover:border-white/25"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={tier.image}
                    alt={tier.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#173526] px-3.5 py-1 font-poster text-xs uppercase tracking-[0.16em] text-[#D8E2C8]">
                    {tier.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#E07A5F]">{tier.capacity}</p>
                    <h4 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-normal text-[#FBF6EC]">
                      {tier.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#FBF6EC]/78">
                      {tier.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5 text-sm text-[#FBF6EC]/85">
                          <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#D8E2C8]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(tier.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FBF6EC]/30 bg-white/5 px-5 py-3 text-xs sm:text-sm font-medium text-[#FBF6EC] transition hover:border-[#C13622] hover:bg-[#C13622]"
                  >
                    {tier.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
