import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoDifferentials } from './components/BentoDifferentials';
import { InteractiveMenu } from './components/InteractiveMenu';
import { TrattoriaSection } from './components/TrattoriaSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationAndReservation } from './components/LocationAndReservation';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { CartItem, MenuItem, EdgeOption } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);

  const handleAddToCartPizza = (item: MenuItem, size: 'media' | 'grande' | 'gigante' = 'grande', edge?: EdgeOption) => {
    const sizeMultiplier = size === 'media' ? 0.85 : size === 'gigante' ? 1.25 : 1.0;
    const baseCalculated = (item.price * sizeMultiplier) + (item.isPizza && edge ? edge.price : 0);
    const cartId = `${item.id}-${size}-${edge ? edge.id : 'none'}-${Date.now()}`;

    const newCartItem: CartItem = {
      cartId,
      item,
      size,
      sizeMultiplier,
      selectedEdge: edge,
      quantity: 1,
      unitPrice: baseCalculated
    };

    setCartItems(prev => [...prev, newCartItem]);
  };

  const handleAddToCartDish = (item: MenuItem) => {
    const cartId = `${item.id}-std-${Date.now()}`;
    const newCartItem: CartItem = {
      cartId,
      item,
      size: 'grande',
      sizeMultiplier: 1.0,
      quantity: 1,
      unitPrice: item.price
    };
    setCartItems(prev => [...prev, newCartItem]);
  };

  const handleUpdateQuantity = (cartId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartId);
      return;
    }
    setCartItems(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#08080a] text-zinc-100 font-sans-body selection:bg-amber-500 selection:text-black">
      {/* Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenReservation={() => setReservationModalOpen(true)}
      />

      {/* Main Page Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onExploreMenu={() => scrollToSection('cardapio')}
          onCustomPizza={() => scrollToSection('massas')}
        />

        {/* Bento Grid Differentials */}
        <BentoDifferentials />

        {/* Full Interactive Menu Gallery */}
        <InteractiveMenu onAddToCart={handleAddToCartPizza} />

        {/* Trattoria Fresh Pastas Section Gallery */}
        <TrattoriaSection onAddToCart={handleAddToCartDish} />

        {/* Testimonials Social Proof */}
        <TestimonialsSection />

        {/* Location & Reservation */}
        <LocationAndReservation
          reservationModalOpen={reservationModalOpen}
          onCloseReservationModal={() => setReservationModalOpen(false)}
          onOpenReservationModal={() => setReservationModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Drawer Modal */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

