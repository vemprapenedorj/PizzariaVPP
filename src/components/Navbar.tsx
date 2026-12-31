import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_INFO } from '../data/trattoriaData';

const NAV_LINKS = [
  { href: '#estrelas', label: 'Estrelas da Casa' },
  { href: '#oficio', label: 'Fermentação 48h' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#salao', label: 'Salão & Eventos' },
  { href: '#reservas', label: 'Reservas' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#C13622] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FBF6EC]"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#DFD3BE] bg-[#FBF6EC]/95 text-[#1F1A17] backdrop-blur-md shadow-sm'
            : 'border-b border-white/10 bg-[#1E1916]/55 text-[#FBF6EC] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#topo" className="flex flex-col leading-none group">
            <span className="font-editorial text-2xl sm:text-[28px] tracking-tight">
              {RESTAURANT_INFO.brand}
            </span>
            <span
              className={`font-poster text-[10px] uppercase tracking-[0.26em] transition-colors ${
                scrolled ? 'text-[#C13622]' : 'text-[#D8E2C8]'
              }`}
            >
              Pizza &amp; Trattoria · Penedo
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C13622] after:transition-all hover:after:w-full ${
                  scrolled ? 'text-[#5D5248] hover:text-[#1F1A17]' : 'text-[#FBF6EC]/85 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#reservas"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#C13622] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FBF6EC] transition duration-200 hover:bg-[#9E2A19] active:scale-[0.98]"
            >
              Reservar mesa
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden cursor-pointer ${
                scrolled
                  ? 'border-[#DFD3BE] bg-[#F2E8D5] text-[#1F1A17]'
                  : 'border-white/25 bg-white/10 text-[#FBF6EC]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile tela cheia */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#173526] px-6 pt-28 pb-10 text-[#FBF6EC] lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-white/15">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-5 font-editorial text-3xl text-[#FBF6EC] transition hover:text-[#D8E2C8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/15 pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#D8E2C8]">
              {RESTAURANT_INFO.addressShort} · {RESTAURANT_INFO.hoursShort}
            </p>
            <a
              href={buildWhatsAppUrl('Olá, La Divina! Vim pelo site e gostaria de reservar uma mesa.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C13622] px-6 py-4 text-sm font-semibold text-[#FBF6EC]"
            >
              Reservar pelo WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
