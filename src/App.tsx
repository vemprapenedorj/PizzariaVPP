import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TriplettaMarquee } from './components/TriplettaMarquee';
import { HouseStarsShowcase } from './components/HouseStarsShowcase';
import { CraftStorySection } from './components/CraftStorySection';
import { FullTrattoriaMenu } from './components/FullTrattoriaMenu';
import { AtmosphereAndEvents } from './components/AtmosphereAndEvents';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#1F1A17]">
      <Navbar />
      <main id="conteudo-principal">
        <Hero />
        <TriplettaMarquee />
        <HouseStarsShowcase />
        <CraftStorySection />
        <FullTrattoriaMenu />
        <AtmosphereAndEvents />
        <ReviewsAndFaq />
        <ReservationSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
