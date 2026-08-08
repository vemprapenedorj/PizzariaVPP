import React from 'react';
import { Sparkles, Flame, Award, Heart, CheckCircle2 } from 'lucide-react';

export const AuthorityMarquee: React.FC = () => {
  const items = [
    { text: 'Massa de Fermentação Natural 48h', icon: Flame },
    { text: 'Bordas Recheadas com Catupiry® Original', icon: Sparkles },
    { text: 'Forno a Lenha de Cúpula Italiana 450°C', icon: Award },
    { text: 'Localização Privilegiada com Deck & Valet', icon: CheckCircle2 },
    { text: 'Atendimento Amigável & Clima Descontraído', icon: Heart },
    { text: 'Pizzas Especiais Criadas pela Casa', icon: Sparkles },
    { text: 'Massas Frescas Feitas Diariamente na Trattoria', icon: Flame },
  ];

  return (
    <div className="relative py-4 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 overflow-hidden text-black font-bold text-xs uppercase tracking-widest shadow-xl">
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3">
              <Icon className="w-4 h-4 fill-black/80" />
              <span>{item.text}</span>
              <span className="text-black/40 text-sm">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
