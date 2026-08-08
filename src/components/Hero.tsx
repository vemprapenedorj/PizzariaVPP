import React from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Award, ArrowRight, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onCustomPizza: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onCustomPizza }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#050508]">
      {/* Immersive Dark Background with Wood-Fired Oven Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1920&auto=format&fit=crop"
          alt="Pizza no forno a lenha artesanal da La Divina Pizza"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter brightness-90"
          referrerPolicy="no-referrer"
        />
        {/* Dark Vignette & Amber Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/60 to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left pt-6">
            
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/90 border border-amber-500/30 backdrop-blur-md mb-6 shadow-xl"
            >
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400/30" />
              <span className="text-xs font-semibold text-amber-300 tracking-wider uppercase">
                Pizzaria Artisanal & Trattoria em Penedo - RJ
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6 text-balance"
            >
              A Verdadeira Arte da Pizza{' '}
              <span className="gold-gradient-text block mt-1">
                em Cada Fatia
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans-body text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed mb-8"
            >
              Massa de fermentação natural 48h assada no forno a lenha a 450°C,{' '}
              <strong className="text-amber-400 font-semibold">bordas recheadas generosas</strong> e receitas exclusivas. Excelente atendimento em localização privilegiada.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onExploreMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black font-extrabold text-sm uppercase tracking-wider hover:brightness-110 gold-glow shadow-xl shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group"
              >
                <span>Ver Galeria de Pizzas</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#massas"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-zinc-900/90 border border-amber-500/40 text-amber-300 hover:text-white hover:bg-zinc-800 font-bold text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>Seção de Massas</span>
              </a>
            </motion.div>

            {/* Quick Micro Social Proof Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 pt-8 border-t border-zinc-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-zinc-400"
            >
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-semibold text-zinc-200">4.9/5 (1.200+ avaliações)</span>
              </div>

              <div className="flex items-center gap-2 text-zinc-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Bordas Recheadas com Catupiry® Original</span>
              </div>

              <div className="flex items-center gap-2 text-zinc-300">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Estacionamento & Valet</span>
              </div>
            </motion.div>

          </div>

          {/* Right Visual Floating Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Circular Featured Pizza Frame */}
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-amber-500/30 gold-border-glow shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop"
                  alt="Pizza artesanal recheada"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent opacity-80" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0d0d12]/90 border border-zinc-800 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-amber-400 font-bold block">
                        Destaque da Casa
                      </span>
                      <h3 className="font-serif-luxury text-lg font-bold text-white">
                        La Divina Trufada & Funghi
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-extrabold text-xs">
                      100% Artesanal
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 - Temperature */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 p-3.5 rounded-2xl bg-zinc-900/95 border border-amber-500/40 backdrop-blur-md shadow-2xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-black font-extrabold">
                  <Flame className="w-6 h-6 fill-black" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-zinc-400 block font-semibold">Forno Italiano</span>
                  <span className="text-sm font-bold text-white">Lenha a 450°C</span>
                </div>
              </motion.div>

              {/* Floating Badge 2 - Stuffed Edge Guarantee */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -right-4 p-3.5 rounded-2xl bg-zinc-900/95 border border-zinc-800 backdrop-blur-md shadow-2xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-lg">
                  ✓
                </div>
                <div>
                  <span className="text-[10px] uppercase text-zinc-400 block font-semibold">Bordas Recheadas</span>
                  <span className="text-sm font-bold text-emerald-400">Catupiry® & Vulcão</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
