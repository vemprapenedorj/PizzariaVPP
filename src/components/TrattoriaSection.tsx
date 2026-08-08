import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UtensilsCrossed, Wine, Eye, X, Phone, Calendar, Star, ShoppingBag, Check } from 'lucide-react';
import { MENU_ITEMS } from '../data/pizzeriaData';
import { MenuItem } from '../types';
import { WhatsappIcon } from './SocialIcons';

interface TrattoriaSectionProps {
  onAddToCart?: (item: MenuItem) => void;
}

export const TrattoriaSection: React.FC<TrattoriaSectionProps> = ({ onAddToCart }) => {
  const pastaItems = MENU_ITEMS.filter(item => item.category === 'massas');
  const [selectedPasta, setSelectedPasta] = useState<MenuItem | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddPastaToCart = () => {
    if (!selectedPasta || !onAddToCart) return;
    onAddToCart(selectedPasta);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      setSelectedPasta(null);
    }, 1200);
  };

  return (
    <section id="massas" className="py-24 bg-[#050508] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-orange-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold tracking-wider uppercase mb-4">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>GALERIA DA TRATTORIA</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 text-balance">
              Seção de Massas Artesanais
            </h2>
            <p className="font-sans-body text-zinc-400 text-base sm:text-lg">
              Receitas de família passadas por gerações. O molho cozinha em fogo brando por 8 horas e cada fio de fettuccine é esticado à mão diariamente.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-end">
            <div className="p-6 rounded-3xl bg-zinc-900/90 border border-zinc-800 backdrop-blur-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Wine className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-amber-400 block">Harmonização Perfeita</span>
                <span className="text-sm font-semibold text-white">Carta de Vinhos Selecionada</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pasta Cards Showcase Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pastaItems.map((pasta) => (
            <motion.div
              key={pasta.id}
              whileHover={{ y: -6 }}
              onClick={() => {
                setSelectedPasta(pasta);
                setAddedFeedback(false);
              }}
              className="rounded-3xl bg-zinc-900/80 border border-zinc-800 p-6 flex flex-col justify-between shadow-2xl group hover:border-amber-500/40 transition-all cursor-pointer"
            >
              <div>
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden mb-6">
                  <img
                    src={pasta.image}
                    alt={pasta.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-400 font-bold text-xs">
                    Massa 100% Artesanal
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-400 font-bold text-xs flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{pasta.rating.toFixed(1)}</span>
                  </div>

                  {/* Price overlay */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/80 border border-amber-500/30 backdrop-blur-md text-amber-400 font-bold text-xs tabular-nums">
                    R$ {pasta.price.toFixed(2)}
                  </div>

                  {/* Hover overlay button */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="px-4 py-2 rounded-full bg-amber-500 text-black font-bold text-xs flex items-center gap-2 shadow-xl">
                      <Eye className="w-4 h-4" />
                      <span>Ver Prato & Pedir</span>
                    </div>
                  </div>
                </div>

                <h3 className="font-serif-luxury text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {pasta.name}
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {pasta.description}
                </p>

                {/* Ingredients list */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {pasta.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pasta Modal Lightbox */}
        <AnimatePresence>
          {selectedPasta && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPasta(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0e0e14] border border-amber-500/40 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedPasta(null)}
                  className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/80 border border-zinc-700 text-white hover:bg-amber-500 hover:text-black transition-all"
                  aria-label="Fechar janela"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                  <img
                    src={selectedPasta.image}
                    alt={selectedPasta.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e14] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 border border-amber-500/40 backdrop-blur-md text-xs font-bold text-amber-400">
                    Massa 100% Artesanal da Casa
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                        Trattoria Tradicional
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-extrabold text-white">
                        {selectedPasta.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase text-zinc-400 block font-semibold">Valor Unitário</span>
                      <span className="font-serif-luxury text-2xl font-bold text-amber-400 tabular-nums">
                        R$ {selectedPasta.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {selectedPasta.description}
                  </p>

                  <div>
                    <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-2">
                      Ingredientes da Massa
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPasta.ingredients.map((ing, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Add to cart action button */}
                  {onAddToCart && (
                    <div className="pt-4 border-t border-zinc-800">
                      <button
                        onClick={handleAddPastaToCart}
                        disabled={addedFeedback}
                        className={`w-full py-4 rounded-full font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-all duration-300 ${
                          addedFeedback
                            ? 'bg-emerald-500 text-black scale-[1.02]'
                            : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black hover:brightness-110 gold-glow hover:scale-[1.01]'
                        }`}
                      >
                        {addedFeedback ? (
                          <>
                            <Check className="w-5 h-5" />
                            <span>Adicionado ao Pedido com Sucesso!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-5 h-5" />
                            <span>Adicionar ao Pedido • R$ {selectedPasta.price.toFixed(2)}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Ol%C3%A1!%20Gostaria%20de%20pedir%20a%20massa%20"${selectedPasta.name}"!`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/40 transition-all hover:scale-[1.01]"
                    >
                      <WhatsappIcon className="w-4 h-4 text-white" />
                      <span>Pedir no WhatsApp</span>
                    </a>

                    <a
                      href="#localizacao"
                      onClick={() => setSelectedPasta(null)}
                      className="py-3.5 px-6 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4 text-amber-400" />
                      <span>Reservar Mesa</span>
                    </a>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

