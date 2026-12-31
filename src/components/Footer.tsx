import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_INFO } from '../data/trattoriaData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E1916] pt-16 pb-28 sm:pb-12 text-[#FBF6EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <p className="font-editorial text-4xl sm:text-5xl text-[#FBF6EC]">
              {RESTAURANT_INFO.brand}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#FBF6EC]/72">
              {RESTAURANT_INFO.tagline}. Farinha italiana Tipo 00, forno a lenha e acolhimento
              caloroso na Avenida das Mangueiras.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="font-poster text-xs uppercase tracking-[0.2em] text-[#D8E2C8]">
              Navegação
            </p>
            <ul className="space-y-2 text-[#FBF6EC]/75">
              <li><a href="#estrelas" className="hover:text-white transition">Estrelas da Casa</a></li>
              <li><a href="#oficio" className="hover:text-white transition">Fermentação 48h</a></li>
              <li><a href="#cardapio" className="hover:text-white transition">Cardápio Completo</a></li>
              <li><a href="#salao" className="hover:text-white transition">Salão, Deck &amp; Eventos</a></li>
              <li><a href="#reservas" className="hover:text-white transition">Reservas</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#FBF6EC]/75">
            <p className="font-poster text-xs uppercase tracking-[0.2em] text-[#D8E2C8]">
              Visite a Casa
            </p>
            <p>{RESTAURANT_INFO.addressFull}</p>
            <p>{RESTAURANT_INFO.hoursWeek}</p>
            <p>{RESTAURANT_INFO.hoursWeekend}</p>
            <a
              href={buildWhatsAppUrl('Olá, La Divina! Vim pelo rodapé do site e gostaria de falar com vocês.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pt-1 text-[#F2D5B8] hover:text-white font-medium"
            >
              WhatsApp {RESTAURANT_INFO.phoneDisplay}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-[#FBF6EC]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.fullName}. Todos os direitos reservados.</p>
          <p>Fotografias editoriais ilustrativas via Unsplash · {RESTAURANT_INFO.instagramHandle}</p>
        </div>
      </div>
    </footer>
  );
};
