import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Flame, Leaf, Search, Sparkles, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CRUST_OPTIONS,
  FULL_MENU,
  MENU_CATEGORIES,
} from '../data/trattoriaData';
import { MenuCategoryId } from '../types';

gsap.registerPlugin(useGSAP);

type FilterTab = MenuCategoryId | 'todos';

export const FullTrattoriaMenu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('especiais');
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [query, setQuery] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return FULL_MENU.filter((item) => {
      if (activeTab !== 'todos' && item.category !== activeTab) return false;
      if (onlyVeg && !item.vegetarian) return false;
      if (normalized) {
        const hay = `${item.name} ${item.italianSub ?? ''} ${item.description}`.toLowerCase();
        return hay.includes(normalized);
      }
      return true;
    });
  }, [activeTab, onlyVeg, query]);

  const activeCategoryMeta =
    activeTab === 'todos'
      ? {
          label: 'Cardápio Completo',
          subtitle: 'Todas as 34 opções entre entradas, forno a lenha, massas, sobremesas e adega',
        }
      : MENU_CATEGORIES.find((c) => c.id === activeTab) ?? MENU_CATEGORIES[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.menu-row-item',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.03,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      });
      return () => mm.revert();
    },
    { scope: listRef, dependencies: [activeTab, onlyVeg, query] }
  );

  return (
    <section
      id="cardapio"
      className="border-y border-[#DFD3BE] bg-[#F2E8D5]/75 py-20 sm:py-28 text-[#1F1A17]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho + busca + filtro vegetariano */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#C13622]">
              La Carta Completa · 34 Preparos da Cozinha
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.06]">
              Do forno a lenha à mesa da <em className="italic">trattoria.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D5248]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar prato ou ingrediente no cardápio"
                placeholder="Buscar sabor ou ingrediente..."
                className="w-full rounded-full border border-[#DFD3BE] bg-[#FBF6EC] py-2.5 pl-10 pr-9 text-sm text-[#1F1A17] placeholder:text-[#5D5248]/70 focus:border-[#C13622] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5D5248] hover:text-[#1F1A17] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyVeg((v) => !v)}
              aria-pressed={onlyVeg}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                onlyVeg
                  ? 'border-[#173526] bg-[#173526] text-[#FBF6EC]'
                  : 'border-[#DFD3BE] bg-[#FBF6EC] text-[#5D5248] hover:border-[#173526] hover:text-[#173526]'
              }`}
            >
              <Leaf className="h-4 w-4" />
              Vegetarianas
            </button>
          </div>
        </div>

        {/* Abas de categoria */}
        <div
          role="tablist"
          aria-label="Categorias do cardápio"
          className="mt-8 flex gap-2 overflow-x-auto no-scrollbar pb-2 lg:flex-wrap lg:overflow-visible"
        >
          {MENU_CATEGORIES.map((cat) => {
            const count = FULL_MENU.filter((i) => i.category === cat.id).length;
            const active = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(cat.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#C13622] text-[#FBF6EC] shadow-sm'
                    : 'border border-[#DFD3BE] bg-[#FBF6EC] text-[#5D5248] hover:border-[#1F1A17] hover:text-[#1F1A17]'
                }`}
              >
                {cat.label}{' '}
                <span className={`ml-1 text-xs tabular-nums ${active ? 'text-[#FBF6EC]/80' : 'text-[#5D5248]/70'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'todos'}
            onClick={() => setActiveTab('todos')}
            className={`shrink-0 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
              activeTab === 'todos'
                ? 'bg-[#1F1A17] text-[#FBF6EC]'
                : 'border border-[#DFD3BE] bg-[#FBF6EC] text-[#5D5248] hover:border-[#1F1A17] hover:text-[#1F1A17]'
            }`}
          >
            Ver tudo ({FULL_MENU.length})
          </button>
        </div>

        {/* Subtítulo da seção ativa */}
        <div className="mt-8 flex flex-col gap-2 border-b border-[#DFD3BE] pb-4 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#1F1A17]">
              {activeCategoryMeta.label}
            </h3>
            <p className="text-sm text-[#5D5248]">{activeCategoryMeta.subtitle}</p>
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#5D5248] tabular-nums">
            Exibindo {visibleItems.length} {visibleItems.length === 1 ? 'preparo' : 'preparos'}
          </p>
        </div>

        {/* Grade Editorial do Cardápio (2 colunas com foto real em cada item) */}
        <div ref={listRef} className="mt-8">
          {visibleItems.length === 0 ? (
            <div className="rounded-lg border border-[#DFD3BE] bg-[#FBF6EC] p-10 text-center">
              <p className="font-editorial text-2xl text-[#1F1A17]">
                Nenhum prato encontrado para esse filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setOnlyVeg(false);
                  setActiveTab('todos');
                }}
                className="mt-4 rounded-full bg-[#173526] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FBF6EC] cursor-pointer"
              >
                Mostrar todo o cardápio
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="menu-row-item group flex items-start gap-4 sm:gap-5 border-b border-[#DFD3BE] pb-7"
                >
                  <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-md bg-[#E7DAC2]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-editorial text-xl sm:text-2xl text-[#1F1A17] leading-tight">
                          {item.name}
                        </h4>
                        {item.italianSub && (
                          <p className="mt-0.5 text-xs font-medium text-[#5D5248]/90">
                            {item.italianSub}
                          </p>
                        )}
                      </div>

                      <div className="shrink-0 text-right tabular-nums">
                        <span className="block font-semibold text-base text-[#C13622]">
                          R$ {item.price}
                        </span>
                        {item.priceMedium && (
                          <span className="block text-[11px] text-[#5D5248]">
                            Média R$ {item.priceMedium}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#5D5248]">{item.description}</p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      {item.badges?.map((badge) => (
                        <span
                          key={badge}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            badge === 'Vegetariana'
                              ? 'bg-[#173526]/10 text-[#173526]'
                              : badge === 'Mais Pedida' || badge === 'Assinatura'
                                ? 'bg-[#C13622]/12 text-[#9E2A19]'
                                : 'bg-[#E7DAC2]/80 text-[#5D5248]'
                          }`}
                        >
                          {badge === 'Vegetariana' && <Leaf className="h-3 w-3" />}
                          {badge === 'Forno 450°C' && <Flame className="h-3 w-3" />}
                          {badge === 'Assinatura' && <Sparkles className="h-3 w-3" />}
                          {badge}
                        </span>
                      ))}
                      {item.serves && (
                        <span className="text-[11px] text-[#5D5248]">· {item.serves}</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Painel Editorial de Bordas Recheadas Assinatura */}
        <div className="mt-14 rounded-xl border border-[#DFD3BE] bg-[#FBF6EC] p-6 sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DFD3BE] pb-6">
            <div>
              <p className="font-poster text-xs uppercase tracking-[0.2em] text-[#C13622]">
                Personalize sua Pizza
              </p>
              <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#1F1A17]">
                Bordas Recheadas Assinatura
              </h3>
            </div>
            <p className="text-sm text-[#5D5248]">
              Peça qualquer pizza com borda tradicional alveolada ou escolha um recheio artesanal na hora.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CRUST_OPTIONS.map((crust) => (
              <div
                key={crust.id}
                className="flex flex-col justify-between rounded-lg border border-[#DFD3BE]/80 bg-[#F2E8D5]/45 p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-editorial text-lg text-[#1F1A17]">{crust.name}</h4>
                  <span className="shrink-0 text-sm font-semibold text-[#C13622] tabular-nums">
                    {crust.price === 0 ? 'Inclusa' : `+ R$ ${crust.price}`}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5D5248]">
                  {crust.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-[#DFD3BE] pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#5D5248]">
              Quer consultar sabores sazonais da noite, opções sem glúten ou encomendar para retirada?
            </p>
            <a
              href={buildWhatsAppUrl('Olá, La Divina! Estava vendo o cardápio completo no site e gostaria de tirar uma dúvida / reservar mesa.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#173526] px-6 py-3 text-xs sm:text-sm font-medium text-[#FBF6EC] transition hover:bg-[#1E4431]"
            >
              Falar com a recepção no WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
