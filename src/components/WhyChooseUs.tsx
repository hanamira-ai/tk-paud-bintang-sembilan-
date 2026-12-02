import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

interface WhyChooseUsProps {
  onNavigateToSPMB: () => void;
}

export default function WhyChooseUs({ onNavigateToSPMB }: WhyChooseUsProps) {
  return (
    <section id="kenapa-kami" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with Decorative Pastel Green Curve Background */}
          <div className="lg:col-span-5 relative flex items-center justify-center" id="why-choose-us-image-container">
            {/* Decorative pastel green curved shape in background */}
            <div className="absolute inset-0 bg-primary-soft/60 rounded-tl-[100px] rounded-br-[100px] rounded-tr-[40px] rounded-bl-[40px] transform -rotate-3 scale-95 -z-10"></div>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-3 w-full max-w-md"
            >
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
                alt="Anak TK PAUD Belajar Ceria"
                className="w-full h-[400px] object-cover rounded-[40px] shadow-lg border-4 border-white relative z-10"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-accent-gold text-primary-dark font-black px-5 py-3 rounded-2xl shadow-xl z-20 text-xs flex items-center space-x-2 transform rotate-2">
                <span>Aktif & Ceria</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Filosofi Pendidikan & Content */}
          <div className="lg:col-span-7 space-y-6" id="why-choose-us-content">
            <div className="space-y-2">
              <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full inline-block">
                Mengapa Memilih Kami?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight leading-tight">
                Filosofi Pendidikan Karakter Sejak Usia Emas
              </h2>
            </div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Di <strong>TK PAUD Bintang Sembilan</strong>, kami meyakini bahwa setiap anak lahir dengan keunikan dan potensi tak terbatas. Filosofi pendidikan kami bertumpu pada keselarasan antara perkembangan kecerdasan intelektual, kemandirian motorik, dan kekuatan akhlak mulia.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start space-x-3 text-sm">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-primary-dark">Belajar Ramah Anak</h4>
                  <p className="text-gray-500 text-xs mt-0.5">Pendekatan saintifik yang santai, bebas tekanan, dan disesuaikan minat natural sang buah hati.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-primary-dark">Inculcation of Aswaja Values</h4>
                  <p className="text-gray-500 text-xs mt-0.5">Penanaman adab sopan santun, doa harian, cinta tanah air, dan shalawat thibil qulub sejak dini.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-primary-dark">Kolaborasi dengan Orang Tua</h4>
                  <p className="text-gray-500 text-xs mt-0.5">Laporan perkembangan berkala dan parenting sharing untuk menyelaraskan stimulasi anak di rumah.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onNavigateToSPMB}
                className="pill-button bg-primary hover:bg-primary-dark text-white px-8 py-3.5 text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer inline-flex items-center space-x-2"
                id="why-choose-us-cta-btn"
              >
                <span>Daftar Sekarang</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
