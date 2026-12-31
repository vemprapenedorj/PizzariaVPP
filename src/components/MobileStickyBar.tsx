import React from 'react';
import { ArrowUpRight, UtensilsCrossed } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/trattoriaData';

export const MobileStickyBar: React.FC = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DFD3BE] bg-[#FBF6EC]/95 px-4 py-3 backdrop-blur-md shadow-[0_-6px_24px_rgba(30,25,22,0.12)] sm:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="#cardapio"
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#173526] bg-[#FBF6EC] px-4 py-3 text-xs font-semibold text-[#173526]"
        >
          <UtensilsCrossed className="h-3.5 w-3.5" />
          Cardápio (34)
        </a>
        <a
          href={buildWhatsAppUrl('Olá, La Divina! Vim pelo site no celular e gostaria de reservar uma mesa.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C13622] px-4 py-3 text-xs font-semibold text-[#FBF6EC]"
        >
          Reservar mesa
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};
