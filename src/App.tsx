import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Profile from './components/Profile';
import WhyChooseUs from './components/WhyChooseUs';
import Statistics from './components/Statistics';
import Programs from './components/Programs';
import SPMB from './components/SPMB';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { Phone, MessageCircle } from 'lucide-react';

export default function App() {
  
  // Callback to handle smooth scrolling to SPMB section when clicking CTA
  const handleScrollToSPMB = () => {
    const spmbSection = document.getElementById('spmb');
    if (spmbSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = spmbSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Callback to handle smooth scrolling to Programs section
  const handleScrollToPrograms = () => {
    const programSection = document.getElementById('program');
    if (programSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = programSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-white font-sans antialiased selection:bg-primary-soft selection:text-primary-dark" id="app-root">
      
      {/* Dynamic Navigation Bar */}
      <Navbar onNavigateToSPMB={handleScrollToSPMB} />

      {/* Main Layout Sections */}
      <main id="main-content">
        
        {/* Section: Hero */}
        <Hero 
          onNavigateToSPMB={handleScrollToSPMB} 
          onNavigateToPrograms={handleScrollToPrograms} 
        />

        {/* Section: Profile, Vision, Mission & NU values */}
        <Profile />

        {/* Section: Why Choose Us */}
        <WhyChooseUs onNavigateToSPMB={handleScrollToSPMB} />

        {/* Section: Statistics */}
        <Statistics />

        {/* Section: Program Belajar (4 Card grid) */}
        <Programs />

        {/* Section: SPMB Online Form & Cost Schedule */}
        <SPMB />

        {/* Section: Activity Photo Gallery */}
        <Gallery />

        {/* Section: Parent Testimonials */}
        <Testimonials />

        {/* Section: Frequently Asked Questions (FAQ) */}
        <FAQ />

        {/* Section: Contact & Map Coordinates */}
        <Contact />

      </main>

      {/* Footer block */}
      <Footer />

      {/* Floating Call-to-Action WhatsApp Chat Button */}
      <div className="fixed bottom-6 right-6 z-40" id="floating-whatsapp-container">
        <a
          href="https://wa.me/6281234567890?text=Assalamualaikum%20Ustadzah%20saya%20tertarik%20dengan%20pendaftaran%20TK%20Bintang%20Sembilan"
          target="_blank"
          rel="noreferrer"
          className="flex items-center space-x-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold p-3 sm:px-5 sm:py-3 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 border border-white/20 animate-bounce cursor-pointer group"
          id="whatsapp-floating-btn"
          style={{ animationDuration: '3s' }}
        >
          <MessageCircle className="w-6 h-6 shrink-0 fill-white text-[#25D366]" />
          <span className="hidden sm:inline text-sm whitespace-nowrap">Tanya Kami (WhatsApp)</span>
        </a>
      </div>

    </div>
  );
}
