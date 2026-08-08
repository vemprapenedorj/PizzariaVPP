import React from 'react';
import { Flame, MapPin, Clock, Heart } from 'lucide-react';
import { WhatsappIcon, InstagramIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#040406] border-t border-zinc-800/80 text-zinc-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/80">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-amber-700 p-[1.5px]">
                <div className="w-full h-full bg-[#0d0d12] rounded-full flex items-center justify-center">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400/30" />
                </div>
              </div>
              <span className="font-serif-luxury text-xl font-bold text-white">
                La Divina Pizza
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Pizzaria artesanal & trattoria. Massa de fermentação natural 48h, bordas recheadas generosas e ingredientes selecionados com paixão.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#cc2366] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                aria-label="Instagram"
                title="Instagram La Divina"
              >
                <InstagramIcon className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#20ba5a] transition-transform"
                aria-label="WhatsApp"
                title="WhatsApp La Divina"
              >
                <WhatsappIcon className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Links Quick Nav */}
          <div>
            <h4 className="font-serif-luxury font-bold text-white text-sm mb-4">Navegação Rápida</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#cardapio" className="hover:text-amber-400 transition-colors">Galeria do Cardápio</a></li>
              <li><a href="#diferenciais" className="hover:text-amber-400 transition-colors">Bordas Recheadas</a></li>
              <li><a href="#massas" className="hover:text-amber-400 transition-colors">Seção de Massas</a></li>
              <li><a href="#depoimentos" className="hover:text-amber-400 transition-colors">Depoimentos dos Clientes</a></li>
              <li><a href="#localizacao" className="hover:text-amber-400 transition-colors">Localização em Penedo</a></li>
            </ul>
          </div>

          {/* Horários */}
          <div>
            <h4 className="font-serif-luxury font-bold text-white text-sm mb-4">Horários de Atendimento</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Ter - Dom: 18h00 às 23h45</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Sex - Sáb: 18h00 às 00h30</span>
              </li>
              <li className="text-zinc-500 pl-5">Segunda: Fechado</li>
            </ul>
          </div>

          {/* Endereço */}
          <div>
            <h4 className="font-serif-luxury font-bold text-white text-sm mb-4">Localização & Salão</h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Avenida das Mangueiras, s/n - Penedo, RJ</span>
              </p>
              <p className="text-emerald-400 font-semibold pl-6">
                Deck ao ar livre & Salão acolhedor
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 La Divina Pizzaria & Trattoria. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            <span>Feito com paixão pela boa gastronomia</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          </p>
        </div>

      </div>
    </footer>
  );
};
