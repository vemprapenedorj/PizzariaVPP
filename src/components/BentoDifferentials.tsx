import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Sparkles, Heart, MapPin, Award, CheckCircle } from 'lucide-react';
import { BENTO_DIFFERENTIALS, EDGE_OPTIONS } from '../data/pizzeriaData';

export const BentoDifferentials: React.FC = () => {
  const [activeEdgeTab, setActiveEdgeTab] = useState(1);

  return (
    <section id="diferenciais" className="py-24 bg-[#08080a] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Por que a La Divina é Única?</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 text-balance">
            Diferenciais que Encantam o Paladar
          </h2>
          <p className="font-sans-body text-zinc-400 text-base sm:text-lg">
            Unimos tradição italiana, inovação em bordas recheadas e um atendimento acolhedor em uma localização privilegiada da cidade.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Large Featured Card - Bordas Recheadas Assinatura */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-3xl bg-zinc-900/80 border border-amber-500/30 p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  Orgulho da Casa
                </span>
                <Sparkles className="w-6 h-6 text-amber-400" />
              </div>

              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-3">
                Bordas Generosamente Recheadas
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                Não deixe a borda no prato! Nossas pizzas acompanham bordas crocantes por fora e transbordando sabor por dentro com os melhores ingredientes do mercado.
              </p>

              {/* Edge Interactive Preview Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {EDGE_OPTIONS.filter(e => e.price > 0).map((edge, idx) => (
                  <button
                    key={edge.id}
                    type="button"
                    onClick={() => setActiveEdgeTab(idx)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      activeEdgeTab === idx
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 gold-glow'
                        : 'bg-zinc-800/60 border-zinc-700/60 text-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    <span className="text-xs font-bold block text-white">{edge.name}</span>
                    <span className="text-[10px] text-amber-400/80 font-medium block mt-0.5">
                      {edge.isSweet ? 'Sobremesa Artesanal' : 'Recheio Cremoso'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Edge Active Description Box */}
            <div className="relative z-10 p-4 rounded-2xl bg-[#08080a]/90 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-amber-400 block">Sabor da Borda Selecionada:</span>
                <span className="text-sm text-zinc-200">
                  {EDGE_OPTIONS.filter(e => e.price > 0)[activeEdgeTab]?.description}
                </span>
              </div>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                100% Cremosidade
              </span>
            </div>
          </motion.div>

          {/* Card 2: Atendimento Amigável & Descontraído */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-zinc-900/80 border border-zinc-800 p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between group"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 fill-amber-400/20" />
              </div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                Atendimento Nota 10
              </span>
              <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                Excelente Atendimento
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Aqui você não é apenas mais um cliente, é parte da nossa família. Atendimento atencioso, descontraído e focado no seu bem-estar.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-zinc-800 flex items-center gap-3 text-xs text-zinc-300">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Garantia de experiência memorável</span>
            </div>
          </motion.div>

          {/* Card 3: Localização Privilegiada */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-zinc-900/80 border border-zinc-800 p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between group"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block mb-1">
                Ponto Nobre no Centro
              </span>
              <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                Localização Privilegiada
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Ambiente amplo com ar-condicionado central, deck ao ar livre aconchegante para noites quentes, estacionamento privativo e valet.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-300">
              <span>Deck Outdoor & Salão VIP</span>
              <span className="text-amber-400 font-semibold">Valet na Porta</span>
            </div>
          </motion.div>

          {/* Card 4: Fermentação Natural 48h */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-3xl bg-zinc-900/80 border border-zinc-800 p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between group"
          >
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop"
                alt="Massa de pizza artesanal"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 max-w-lg">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                <Flame className="w-6 h-6 fill-amber-400/20" />
              </div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                Segredo da Massa
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-3">
                Fermentação Natural de 48 Horas
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
                Nossa massa matura lentamente por dois dias inteiros. O resultado? Uma borda aerada, crocante por fora, absurdamente leve por dentro e com digestão 100% perfeita.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1.5 rounded-xl bg-zinc-800 border border-zinc-700 text-xs font-medium text-zinc-200">
                  🇮🇹 Farinha Italiana Tipo 00
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-zinc-800 border border-zinc-700 text-xs font-medium text-zinc-200">
                  🌾 Zero Aditivos Químicos
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-zinc-800 border border-zinc-700 text-xs font-medium text-zinc-200">
                  🔥 Forno a Lenha 450°C
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
