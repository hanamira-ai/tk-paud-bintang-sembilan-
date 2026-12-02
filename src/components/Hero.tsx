import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, BookOpen } from 'lucide-react';
import { SCHOOL_NAME, SCHOOL_TAGLINE, SCHOOL_SUBTITLE } from '../data';
import heroKidsImg from '../assets/images/happy_kindergarten_kids_1784606995920.jpg';

interface HeroProps {
  onNavigateToSPMB: () => void;
  onNavigateToPrograms: () => void;
}

export default function Hero({ onNavigateToSPMB, onNavigateToPrograms }: HeroProps) {
  return (
    <section
      id="beranda"
      className="relative min-h-screen pt-32 pb-32 flex items-center hero-gradient overflow-hidden text-white"
    >
      {/* Absolute Decorative Star/Light Accents */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-accent-gold/40 rounded-full blur-xs animate-pulse"></div>
      <div className="absolute top-1/3 right-12 w-6 h-6 bg-accent-gold/35 rounded-full blur-xs animate-bounce" style={{ animationDuration: '6s' }}></div>
      <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-white/30 rounded-full blur-xs animate-pulse"></div>

      {/* Grid Pattern Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            id="hero-text-container"
          >
            {/* Welcome Badge */}
            <div className="inline-flex items-center space-x-2 bg-accent-gold/20 border border-accent-gold/40 text-accent-gold px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selamat Datang di {SCHOOL_NAME}</span>
            </div>

            {/* Main Heading */}
            <h1 className="rounded-heading text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-4" id="hero-title">
              {SCHOOL_TAGLINE}
            </h1>

            {/* Subheading / Description */}
            <p className="text-emerald-50 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {SCHOOL_SUBTITLE}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4" id="hero-cta-buttons">
              <button
                onClick={onNavigateToSPMB}
                className="w-full sm:w-auto pill-button bg-accent-gold text-primary-dark hover:bg-white px-8 py-3.5 shadow-md hover:shadow-lg text-center cursor-pointer text-sm"
              >
                Daftar Sekarang
              </button>
              <button
                onClick={onNavigateToPrograms}
                className="w-full sm:w-auto pill-button border-2 border-white/40 text-white hover:bg-white/10 px-8 py-3.5 transition-all text-center cursor-pointer text-sm"
              >
                Lihat Program Belajar
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <span className="block text-2xl font-extrabold text-accent-gold">A</span>
                <span className="text-xs text-primary-soft/80 font-medium">Akreditasi BAN-PAUD</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-accent-gold">100%</span>
                <span className="text-xs text-primary-soft/80 font-medium">Guru Tersertifikasi</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-accent-gold">1:10</span>
                <span className="text-xs text-primary-soft/80 font-medium">Rasio Guru & Murid</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div
            className="lg:col-span-5 flex justify-center items-center relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            id="hero-image-container"
          >
            {/* Playful Circle Background Shapes */}
            <div className="absolute -inset-4 bg-accent-gold/10 rounded-full blur-2xl"></div>
            <div className="absolute -top-12 -left-12 w-24 h-24 bg-primary-soft/20 rounded-full blur-xl animate-pulse"></div>

            {/* Glow effect behind the floating photo card */}
            <div 
              className="absolute pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(74, 222, 128, 0.6) 0%, rgba(74, 222, 128, 0) 70%)',
                width: '130%',
                height: '130%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 0,
                filter: 'blur(85px)'
              }}
            />

            {/* Main Framed Photo */}
            <div className="relative z-10 bg-white p-3 rounded-3xl shadow-2xl transform rotate-1 hover:rotate-0 transition-all duration-500 max-w-sm sm:max-w-md">
              <img
                src={heroKidsImg}
                alt="Smiling Kindergarten Children"
                className="rounded-2xl w-full h-auto object-cover border border-gray-100"
                referrerPolicy="no-referrer"
              />
              {/* Overlaid Info Bubble */}
              <div className="absolute bottom-6 -left-6 bg-white p-3 rounded-2xl shadow-xl flex items-center space-x-3 text-primary-dark max-w-[210px] border border-gray-50 transform -rotate-2">
                <div className="bg-primary-soft p-2 rounded-xl text-primary">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold leading-none text-gray-400 uppercase tracking-wider">Pendaftaran</p>
                  <p className="text-xs font-black text-gray-800 mt-1">TA 2026/2027 Dibuka!</p>
                </div>
              </div>

              {/* Overlaid Secondary Badge */}
              <div className="absolute -top-4 -right-4 bg-accent-gold text-primary-dark py-1.5 px-3 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md transform rotate-6">
                Aswaja Nahdliyah 🌟
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Glow path duplikat di belakang (CARA 2 dengan Hot Core + Screen Blend Mode) */}
      <div 
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        style={{
          height: '60px',
          zIndex: 5,
          overflow: 'visible'
        }}
      >
        <svg 
          className="w-full h-full" 
          preserveAspectRatio="none" 
          viewBox="0 0 1440 320"
          style={{
            overflow: 'visible'
          }}
        >
          {/* LAPISAN PERTAMA (Solid Glow) */}
          <path 
            d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,229.3C840,256,960,288,1080,266.7C1200,245,1320,171,1380,133.3L1440,96" 
            fill="none"
            stroke="#4ADE80"
            strokeWidth="14px"
            strokeLinecap="round"
            style={{
              mixBlendMode: 'screen',
              filter: 'blur(16px) drop-shadow(0 0 15px rgba(74, 222, 128, 0.95)) drop-shadow(0 0 35px rgba(74, 222, 128, 0.75))',
              opacity: 0.9
            }}
          />
          {/* LAPISAN KEDUA (Hot Core) */}
          <path 
            d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,229.3C840,256,960,288,1080,266.7C1200,245,1320,171,1380,133.3L1440,96" 
            fill="none"
            stroke="#A8FFB0"
            strokeWidth="4px"
            strokeLinecap="round"
            style={{
              mixBlendMode: 'screen',
              filter: 'blur(5px) drop-shadow(0 0 8px rgba(168, 255, 176, 0.95))',
              opacity: 1
            }}
          />
        </svg>
      </div>

      {/* Cloud divider from Geometric Balance Theme */}
      <svg 
        className="cloud-divider" 
        preserveAspectRatio="none" 
        viewBox="0 0 1440 320"
        style={{
          zIndex: 10
        }}
      >
        <path d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,229.3C840,256,960,288,1080,266.7C1200,245,1320,171,1380,133.3L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
      </svg>
    </section>
  );
}
