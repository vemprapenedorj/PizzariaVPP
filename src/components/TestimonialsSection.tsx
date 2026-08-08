import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react';
import { TESTIMONIALS } from '../data/pizzeriaData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>PROVA SOCIAL & AVALIAÇÕES</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Depoimentos dos Nossos Clientes
          </h2>
          <p className="font-sans-body text-zinc-400 text-base sm:text-lg">
            A opinião espontânea de quem vivencia a verdadeira experiência gastronômica da La Divina.
          </p>
        </div>

        {/* 3 Featured Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 shadow-2xl flex flex-col justify-between relative overflow-hidden group transition-all"
            >
              {/* Subtle Quote Background Icon */}
              <Quote className="w-16 h-16 text-amber-500/10 absolute top-4 right-4 pointer-events-none group-hover:text-amber-500/20 transition-colors" />

              <div>
                {/* Rating Stars & Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{t.tag}</span>
                  </span>
                </div>

                {/* Comment Text */}
                <p className="font-serif-luxury text-base sm:text-lg text-zinc-100 italic leading-relaxed mb-8">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-zinc-800 flex items-center gap-4 mt-auto">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/40 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h4 className="font-serif-luxury text-base font-bold text-white truncate">
                    {t.name}
                  </h4>
                  <p className="text-xs text-zinc-400 truncate mt-0.5">{t.role}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Google Ratings Trust Ribbon */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 max-w-3xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
              4.9
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Classificação no Google</span>
              <span className="text-[11px] text-zinc-400">Com base em 1.280+ avaliações reais</span>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-zinc-800 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
              100%
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Satisfeitos no Salão & Delivery</span>
              <span className="text-[11px] text-zinc-400">Atendimento 5 estrelas em Penedo - RJ</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
