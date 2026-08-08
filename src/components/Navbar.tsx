import React, { useState, useEffect } from 'react';
import { ShoppingBag, Flame, MapPin, Phone, Menu, X, Sparkles, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WhatsappIcon, InstagramIcon } from './SocialIcons';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Cardápio (Pizzas)', href: '#cardapio' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Massas', href: '#massas' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Localização', href: '#localizacao' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08080a]/90 backdrop-blur-md py-3 border-b border-zinc-800/80 shadow-2xl shadow-black/50'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-amber-700 p-[1.5px] gold-glow transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#0d0d12] rounded-full flex items-center justify-center">
                <Flame className="w-5 h-5 text-amber-400 fill-amber-400/30" />
              </div>
            </div>
            <div>
              <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-tight text-white block leading-none">
                La Divina
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400/90 font-medium block mt-0.5">
                Pizzaria & Trattoria
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-amber-400 transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-200 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300 group shadow-lg active:scale-95"
              aria-label="Ver Pedido"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-[11px] flex items-center justify-center rounded-full shadow-md"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Instagram Official Icon Button (Rounded corners) */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              title="Siga a La Divina no Instagram"
              className="p-2.5 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#cc2366] text-white shadow-lg hover:scale-105 hover:brightness-110 transition-all active:scale-95 flex items-center justify-center"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>

            {/* Direct WhatsApp Icon Button (Rounded corners, Icon Only) */}
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20ver%20o%20card%C3%A1pio%20e%20fazer%20um%20pedido%20na%20La%20Divina%20Pizza!"
              target="_blank"
              rel="noreferrer"
              title="Falar no WhatsApp"
              className="p-2.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-lg shadow-emerald-900/40 hover:scale-105 transition-all active:scale-95 flex items-center justify-center"
            >
              <WhatsappIcon className="w-5 h-5 text-white" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0a0a0f]/95 border-b border-zinc-800 backdrop-blur-xl px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-zinc-200 hover:text-amber-400 py-2 border-b border-zinc-800/50 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs text-amber-500/60">→</span>
                </a>
              ))}

              <div className="pt-2">
                <a
                  href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20pedido!"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#25D366] text-white font-extrabold text-sm shadow-lg shadow-emerald-900/40 active:scale-95"
                >
                  <WhatsappIcon className="w-5 h-5 text-white" />
                  <span>Atendimento no WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
