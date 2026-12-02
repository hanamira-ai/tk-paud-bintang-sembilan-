import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HeartHandshake, Users, ShieldCheck, HelpCircle, X, ArrowRight, CheckCircle } from 'lucide-react';
import { PROGRAMS } from '../data';
import { ProgramItem } from '../types';

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-primary-dark" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-primary-dark" />;
      case 'Users':
        return <Users className="w-6 h-6 text-primary-dark" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-primary-dark" />;
      default:
        return <HelpCircle className="w-6 h-6 text-primary-dark" />;
    }
  };

  return (
    <section id="program" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="programs-header">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full">
            Kurikulum & Layanan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Program Belajar Unggulan Kami
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Kami menghadirkan lingkungan asuh terbaik yang merangsang tumbuh kembang anak secara menyeluruh—memadukan stimulasi kognitif dasar, kreativitas, pembiasaan akhlakul karimah, dan kesiapan transisi sekolah dasar.
          </p>
        </div>

        {/* 4 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="programs-grid">
          {PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.id}
              className="bg-neutral-light border border-gray-100 p-6 rounded-3xl card-shadow flex flex-col justify-between items-center text-center group relative overflow-hidden transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              id={`program-card-${program.id}`}
            >
              {/* Playful top background light bubble on hover */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-primary-soft/40 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

              <div className="space-y-4 relative z-10 flex flex-col items-center">
                {/* Unified Icon Style: circular bg (primary-soft), icon (primary-dark) */}
                <div className="w-14 h-14 bg-primary-soft rounded-2xl flex items-center justify-center border border-primary-soft/60">
                  {getIcon(program.iconName)}
                </div>

                <h3 className="text-lg font-bold text-primary-dark tracking-tight transition-colors">
                  {program.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {program.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-200/50 w-full relative z-10 flex justify-center" id={`program-action-${program.id}`}>
                <button
                  onClick={() => setSelectedProgram(program)}
                  className="text-primary text-xs font-bold uppercase tracking-wider hover:text-primary-dark cursor-pointer inline-flex items-center space-x-1"
                >
                  <span>Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout Info */}
        <div className="mt-16 p-6 rounded-3xl bg-primary-dark text-white max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6" id="programs-callout">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-extrabold text-accent-gold">Ingin melihat langsung aktivitas kami?</h4>
            <p className="text-xs text-primary-soft/90">Silakan jadwalkan kunjungan (school tour) bersama ustadzah kami.</p>
          </div>
          <a
            href="#kontak"
            className="bg-primary hover:bg-primary/90 text-white text-xs font-extrabold px-6 py-3 rounded-full transition-colors inline-block whitespace-nowrap shadow-xs"
          >
            Hubungi Sekolah
          </a>
        </div>
      </div>

      {/* Interactive Modal Details */}
      <AnimatePresence>
        {selectedProgram && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            id="program-modal-overlay"
          >
            <motion.div
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              id="program-modal-content"
            >
              {/* Top Accent Stripe */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary to-accent-gold"></div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
                aria-label="Tutup"
                id="program-modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-primary-soft rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-primary/10">
                    {getIcon(selectedProgram.iconName)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary-soft/50 px-2 py-1 rounded-md">
                      TK/PAUD Bintang Sembilan
                    </span>
                    <h4 className="text-xl font-extrabold text-primary-dark mt-1">
                      {selectedProgram.title}
                    </h4>
                  </div>
                </div>

                {/* Main Detail Text */}
                <div className="space-y-4">
                  <p className="text-gray-700 text-sm leading-relaxed font-medium">
                    {selectedProgram.detailText}
                  </p>

                  <div className="bg-neutral-light p-4 rounded-2xl border border-gray-100 space-y-3">
                    <h5 className="text-xs font-extrabold text-primary-dark uppercase tracking-wider">
                      Fokus Capaian Pembelajaran:
                    </h5>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <li className="flex items-start space-x-2 text-xs text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>Kecerdasan emosi & sosial</span>
                      </li>
                      <li className="flex items-start space-x-2 text-xs text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>Kreativitas & motorik</span>
                      </li>
                      <li className="flex items-start space-x-2 text-xs text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>Logika matematika dasar</span>
                      </li>
                      <li className="flex items-start space-x-2 text-xs text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>Karakter Islami & Cinta Masjid</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="px-4 py-2 text-xs font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-full cursor-pointer"
                  >
                    Kembali
                  </button>
                  <a
                    href="#spmb"
                    onClick={() => setSelectedProgram(null)}
                    className="bg-primary hover:bg-primary-dark text-white text-xs font-extrabold px-5 py-2.5 rounded-full transition-colors cursor-pointer shadow-xs"
                  >
                    Daftar Sekarang
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
