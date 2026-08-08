import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star, Flame, Sparkles, X, Eye, Phone, Calendar, ShoppingBag, Check } from 'lucide-react';
import { MENU_ITEMS, EDGE_OPTIONS } from '../data/pizzeriaData';
import { MenuItem, CategoryType, EdgeOption } from '../types';
import { WhatsappIcon } from './SocialIcons';

interface InteractiveMenuProps {
  onAddToCart?: (item: MenuItem, size: 'media' | 'grande' | 'gigante', selectedEdge?: EdgeOption) => void;
}

export const InteractiveMenu: React.FC<InteractiveMenuProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string | null>(null);
  
  // Lightbox Modal for viewing dish photo in detail
  const [selectedImageItem, setSelectedImageItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<'media' | 'grande' | 'gigante'>('grande');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string>('sem_borda');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const categories = [
    { id: 'todas', label: 'Todas as Opções' },
    { id: 'especiais', label: 'Pizzas Especiais' },
    { id: 'tradicionais', label: 'Pizzas Tradicionais' },
    { id: 'doces', label: 'Pizzas Doces' },
    { id: 'massas', label: 'Massas da Trattoria' },
    { id: 'bebidas', label: 'Bebidas & Vinhos' }
  ];

  const tagFilters = [
    { id: 'mais_pedida', label: '🔥 Mais Pedidas' },
    { id: 'especial_casa', label: '✨ Especial da Casa' },
    { id: 'vegetariana', label: '🌱 Vegetariana' },
    { id: 'doce', label: '🍫 Doces Sobremesa' }
  ];

  // Filter Items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'todas' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesTag = selectedTagFilter
      ? item.tags?.includes(selectedTagFilter as any)
      : true;

    return matchesCategory && matchesSearch && matchesTag;
  });

  const handleOpenItemModal = (item: MenuItem) => {
    setSelectedImageItem(item);
    setSelectedSize('grande');
    setSelectedEdgeId('sem_borda');
    setAddedFeedback(false);
  };

  const handleAddItemToCart = () => {
    if (!selectedImageItem || !onAddToCart) return;
    const chosenEdge = EDGE_OPTIONS.find(e => e.id === selectedEdgeId);
    onAddToCart(selectedImageItem, selectedSize, chosenEdge);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      setSelectedImageItem(null);
    }, 1200);
  };

  // Calculate dynamic price for modal
  const sizeMultiplier = selectedSize === 'media' ? 0.85 : selectedSize === 'gigante' ? 1.25 : 1;
  const currentEdge = EDGE_OPTIONS.find(e => e.id === selectedEdgeId);
  const currentPrice = selectedImageItem
    ? (selectedImageItem.price * sizeMultiplier) + (selectedImageItem.isPizza && currentEdge ? currentEdge.price : 0)
    : 0;

  return (
    <section id="cardapio" className="py-24 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Flame className="w-3.5 h-3.5" />
            <span>GALERIA ILUSTRADA & CARDÁPIO</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 text-balance">
            Galeria do Cardápio La Divina
          </h2>
          <p className="font-sans-body text-zinc-400 text-base sm:text-lg">
            Conheça a apresentação e a fartura dos nossos pratos. Clique em qualquer foto para personalizar tamanho, escolher borda recheada e adicionar ao seu pedido.
          </p>
        </div>

        {/* Search & Tag Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              name="search-menu"
              placeholder="Buscar sabor ou ingrediente…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-xs text-zinc-500 hover:text-white transition-colors"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap items-center gap-2">
            {tagFilters.map((tag) => {
              const isSelected = selectedTagFilter === tag.id;
              return (
                <button
                  key={tag.id}
                  onClick={() => setSelectedTagFilter(isSelected ? null : tag.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as CategoryType)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black border-amber-400 shadow-lg gold-glow'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => handleOpenItemModal(item)}
              className="rounded-3xl bg-zinc-900/80 border border-zinc-800/90 overflow-hidden hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl cursor-pointer"
            >
              <div>
                {/* Image Showcase Container */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80" />

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/80 border border-amber-500/30 backdrop-blur-md text-amber-400 font-bold text-xs tabular-nums">
                    a partir de R$ {item.price.toFixed(2)}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 border border-amber-500/30 backdrop-blur-md flex items-center gap-1 text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{item.rating.toFixed(1)}</span>
                  </div>

                  {/* Tag Badges */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                      {item.tags.includes('mais_pedida') && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500 text-black font-extrabold text-[10px] uppercase">
                          Mais Pedida
                        </span>
                      )}
                      {item.tags.includes('especial_casa') && (
                        <span className="px-2.5 py-1 rounded-full bg-orange-600 text-white font-bold text-[10px] uppercase">
                          Especial
                        </span>
                      )}
                    </div>
                  )}

                  {/* Hover Overlay Icon */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <div className="px-4 py-2 rounded-full bg-amber-500 text-black font-bold text-xs flex items-center gap-2 shadow-xl">
                      <Eye className="w-4 h-4" />
                      <span>Ver Detalhes & Personalizar</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif-luxury text-xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2">
                    {item.name}
                  </h3>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.description}
                  </p>

                  {/* Ingredients Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.ingredients.map((ing, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 font-medium"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-zinc-900/50 rounded-3xl border border-zinc-800">
            <p className="text-zinc-400 text-base mb-4">Nenhum prato encontrado com essa busca.</p>
            <button
              onClick={() => {
                setActiveCategory('todas');
                setSearchQuery('');
                setSelectedTagFilter(null);
              }}
              className="px-5 py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs uppercase tracking-wider"
            >
              Limpar Filtros
            </button>
          </div>
        )}

        {/* Full Image Lightbox Modal with Cart & Customization */}
        <AnimatePresence>
          {selectedImageItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImageItem(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0e0e14] border border-amber-500/40 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImageItem(null)}
                  className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/80 border border-zinc-700 text-white hover:bg-amber-500 hover:text-black transition-all"
                  aria-label="Fechar janela"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Large High-Res Image */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                  <img
                    src={selectedImageItem.image}
                    alt={selectedImageItem.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e14] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 border border-amber-500/40 backdrop-blur-md flex items-center gap-1.5 text-xs font-bold text-amber-400">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{selectedImageItem.rating.toFixed(1)} / 5.0</span>
                  </div>
                </div>

                {/* Modal Content Details */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                        {selectedImageItem.isPizza ? 'Pizza Artesanal' : 'Prato Especial'}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-extrabold text-white">
                        {selectedImageItem.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase text-zinc-400 block font-semibold">Valor Total</span>
                      <span className="font-serif-luxury text-2xl font-bold text-amber-400 tabular-nums">
                        R$ {currentPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {selectedImageItem.description}
                  </p>

                  {/* Ingredients Breakdown */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-2">
                      Ingredientes Selecionados
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImageItem.ingredients.map((ing, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pizza Size Selector (If Pizza) */}
                  {selectedImageItem.isPizza && (
                    <div className="pt-4 border-t border-zinc-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                        1. Escolha o Tamanho da Pizza
                      </h4>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'media', label: 'Média (6 fatias)', mult: 0.85 },
                          { id: 'grande', label: 'Grande (8 fatias)', mult: 1.0 },
                          { id: 'gigante', label: 'Gigante (12 fatias)', mult: 1.25 },
                        ].map((size) => (
                          <button
                            key={size.id}
                            type="button"
                            onClick={() => setSelectedSize(size.id as any)}
                            className={`p-3 rounded-2xl border text-center transition-all ${
                              selectedSize === size.id
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md'
                                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                            }`}
                          >
                            <span className="block text-xs font-bold text-white">{size.label.split(' ')[0]}</span>
                            <span className="block text-[10px] text-zinc-400">{size.label.split('(')[1]?.replace(')', '')}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bordas Recheadas Selector (If Pizza) */}
                  {selectedImageItem.isPizza && (
                    <div className="pt-4 border-t border-zinc-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                        2. Borda Recheada (Opcional)
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {EDGE_OPTIONS.map((edge) => (
                          <button
                            key={edge.id}
                            type="button"
                            onClick={() => setSelectedEdgeId(edge.id)}
                            className={`p-3 rounded-2xl border text-left transition-all ${
                              selectedEdgeId === edge.id
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md'
                                : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                            }`}
                          >
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-white">{edge.name}</span>
                              <span className="text-amber-400 font-semibold tabular-nums">
                                {edge.price > 0 ? `+ R$ ${edge.price.toFixed(2)}` : 'Grátis'}
                              </span>
                            </div>
                            <span className="text-[11px] text-zinc-400 block">{edge.description}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Primary Add to Cart Button */}
                  {onAddToCart && (
                    <div className="pt-4 border-t border-zinc-800">
                      <button
                        onClick={handleAddItemToCart}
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
                            <span>Adicionar ao Pedido • R$ {currentPrice.toFixed(2)}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Secondary Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Ol%C3%A1!%20Gostaria%20de%20pedir%20o%20item%20"${selectedImageItem.name}"%20(Tamanho:%20${selectedSize.toUpperCase()}%20${selectedImageItem.isPizza && currentEdge ? `com Borda: ${currentEdge.name}` : ''})%20da%20La%20Divina%20Pizza!`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/40 transition-all hover:scale-[1.01]"
                    >
                      <WhatsappIcon className="w-4 h-4 text-white" />
                      <span>Pedir Direto no WhatsApp</span>
                    </a>

                    <a
                      href="#localizacao"
                      onClick={() => setSelectedImageItem(null)}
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

