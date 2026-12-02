import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import { SCHOOL_NAME } from '../data';

interface NavbarProps {
  onNavigateToSPMB: () => void;
}

export default function Navbar({ onNavigateToSPMB }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ['beranda', 'profil', 'program', 'spmb', 'galeri', 'kontak'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'profil', label: 'Profil & Nilai' },
    { id: 'program', label: 'Program Belajar' },
    { id: 'spmb', label: 'Pendaftaran (SPMB)' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kontak', label: 'Kontak' },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-md py-3 border-b border-gray-100'
          : 'bg-white/95 md:bg-transparent md:backdrop-blur-none py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => handleScrollTo('beranda')}
            id="navbar-logo-container"
          >
            {/* Custom NU-influenced minimalist logo: open book + crescent moon + star */}
            <div className="relative w-11 h-11 bg-primary-soft rounded-xl flex items-center justify-center text-primary border border-primary/20 shrink-0 shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-primary"
              >
                {/* Book path */}
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              {/* Crescent Moon & Star Accent */}
              <div className="absolute -top-1.5 -right-1.5 bg-accent-gold text-primary-dark w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shadow-xs">
                ⭐
              </div>
            </div>

            <div>
              <span
                className={`block font-extrabold text-base tracking-tight leading-none ${
                  scrolled ? 'text-primary-dark' : 'text-primary-dark md:text-white'
                }`}
              >
                TK Bintang Sembilan
              </span>
              <span
                className={`block text-[10px] font-semibold tracking-wider uppercase mt-1 ${
                  scrolled ? 'text-primary/80' : 'text-primary-soft/90 md:text-accent-gold'
                }`}
              >
                Yayasan Ma'arif NU
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1" id="desktop-menu">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? scrolled
                      ? 'bg-primary-soft text-primary-dark'
                      : 'bg-white/20 text-white shadow-xs'
                    : scrolled
                    ? 'text-gray-600 hover:text-primary hover:bg-gray-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={onNavigateToSPMB}
              className="bg-primary hover:bg-primary-dark text-white font-bold py-2.5 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-sm hover:shadow-md cursor-pointer text-sm"
              id="cta-register-desktop"
            >
              Daftar Sekarang
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                scrolled ? 'text-primary-dark hover:bg-gray-100' : 'text-primary-dark md:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Menu"
              id="mobile-menu-toggle-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 shadow-lg" id="mobile-menu-drawer">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${
                  activeSection === item.id
                    ? 'bg-primary-soft text-primary-dark'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2 px-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onNavigateToSPMB();
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-full transition-colors text-center block shadow-sm"
                id="cta-register-mobile"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
