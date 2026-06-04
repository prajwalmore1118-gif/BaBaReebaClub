import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ScrollingText from '@/components/ScrollingText';
import AboutSection from '@/components/AboutSection';
import PortfolioSection from '@/components/PortfolioSection';
import MenuCategories from '@/components/MenuCategories';
import SignatureCrafts from '@/components/SignatureCrafts';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative bg-black text-white">
      <Header />
      <main>
        <HeroSection />
        <ScrollingText />
        <AboutSection />
        <PortfolioSection />
        <MenuCategories />
        <SignatureCrafts />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
