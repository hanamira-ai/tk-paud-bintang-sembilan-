import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Compass, Heart, Award, Calendar, MapPin, Clock } from 'lucide-react';
import { CORE_VALUES, AGENDA_KEGIATAN, SCHOOL_NAME } from '../data';

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'visi' | 'nilai'>('visi');

  return (
    <section id="profil" className="py-24 bg-neutral-light relative overflow-hidden">
      {/* Absolute Decorative Leaves/Shapes */}
      <div className="absolute top-20 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 left-0 w-40 h-40 bg-accent-gold/5 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="profile-title-container">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full">
            Tentang Yayasan & Karakter
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Profil & Landasan Karakter Anak
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Mendidik dengan hati, menanamkan nilai moral aswaja, serta membangun dasar akademik anak yang kreatif, gembira, dan berkarakter kuat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="profile-container">
          
          {/* Left Column: Visi, Misi & Ke-NU-an Tabs */}
          <div className="lg:col-span-7 space-y-8" id="profile-left-column">
            {/* Tab Toggles */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('visi')}
                className={`py-3 px-6 text-sm font-black border-b-2 transition-all cursor-pointer ${
                  activeTab === 'visi'
                    ? 'border-primary text-primary-dark'
                    : 'border-transparent text-gray-500 hover:text-primary'
                }`}
              >
                Visi, Misi & Sejarah
              </button>
              <button
                onClick={() => setActiveTab('nilai')}
                className={`py-3 px-6 text-sm font-black border-b-2 transition-all cursor-pointer ${
                  activeTab === 'nilai'
                    ? 'border-primary text-primary-dark'
                    : 'border-transparent text-gray-500 hover:text-primary'
                }`}
              >
                Nilai Islami Aswaja (NU)
              </button>
            </div>

            {/* Tab Contents */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 card-shadow min-h-[380px]" id="profile-tabs-content">
              {activeTab === 'visi' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                  id="tab-visi-content"
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-primary-dark flex items-center space-x-2">
                      <Compass className="w-5 h-5 text-primary" />
                      <span>Visi Kami</span>
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed font-semibold italic border-l-4 border-accent-gold pl-4 py-1">
                      &ldquo;Mewujudkan Generasi Cerdas Mandiri yang Berakhlakul Karimah, Unggul dalam Prestasi, dan Berakar pada Tradisi Amaliah Ahlussunnah wal Jama'ah An-Nahdliyah Sejak Dini.&rdquo;
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-extrabold text-primary-dark flex items-center space-x-2">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      <span>Misi Utama</span>
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                      <li className="flex items-start space-x-3">
                        <span className="w-5 h-5 bg-primary-soft text-primary-dark rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                        <span>Melaksanakan kegiatan pembelajaran bermain yang terintegrasi (motorik, bahasa, kognitif, seni).</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <span className="w-5 h-5 bg-primary-soft text-primary-dark rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                        <span>Membiasakan amaliah harian berpaham Aswaja NU (shalawat, bersedekah, rukun berteman, adab santun).</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <span className="w-5 h-5 bg-primary-soft text-primary-dark rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
                        <span>Membina kemandirian, kepercayaan diri, serta menumbuhkembangkan bakat unik setiap anak.</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <span className="w-5 h-5 bg-primary-soft text-primary-dark rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">4</span>
                        <span>Membangun kerja sama yang harmonis, profesional, dan transparan bersama wali murid dan masyarakat luas.</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                  id="tab-nilai-content"
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-primary-dark flex items-center space-x-2">
                      <Heart className="w-5 h-5 text-primary" />
                      <span>Empat Landasan Ahlussunnah wal Jama'ah</span>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Kami merumuskan karakter anak berlandaskan 4 nilai kebangsaan dan keagamaan yang moderat dan toleran (Nahdlatul Ulama):
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CORE_VALUES.map((val, idx) => (
                      <div key={idx} className="p-4 bg-neutral-light rounded-2xl border border-gray-100 flex flex-col justify-between">
                        <h4 className="text-sm font-extrabold text-primary-dark flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                          <span>{val.title}</span>
                        </h4>
                        <p className="text-gray-600 text-xs mt-1.5 leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-primary/5 p-3 rounded-2xl border border-primary/10 text-center text-[11px] font-bold text-primary-dark">
                    🇲🇨 Hubbul Wathan Minal Iman &mdash; Cinta Tanah Air adalah Sebagian dari Iman
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column: agenda kegiatan / news bulletin */}
          <div className="lg:col-span-5 space-y-6" id="profile-right-column">
            <div className="bg-primary-dark text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-md border border-primary-dark/50">
              <div className="space-y-2">
                <span className="text-[10px] bg-accent-gold text-primary-dark font-black tracking-widest uppercase px-2.5 py-1 rounded-md">
                  Agenda Sekolah
                </span>
                <h3 className="text-xl font-extrabold tracking-tight">
                  Kegiatan Terdekat Siswa
                </h3>
                <p className="text-primary-soft/80 text-xs leading-relaxed">
                  Informasi jadwal agenda kegiatan yang melibatkan siswa, wali murid, dan ustadzah pengasuh.
                </p>
              </div>

              <div className="space-y-4" id="agenda-list">
                {AGENDA_KEGIATAN.map((agenda) => (
                  <div
                    key={agenda.id}
                    className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold text-white leading-tight">
                        {agenda.title}
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-primary-soft">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent-gold shrink-0" />
                        <span>{agenda.date}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5 text-accent-gold shrink-0" />
                        <span>{agenda.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 text-[11px] text-primary-soft border-t border-white/5 pt-2 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-accent-gold shrink-0" />
                      <span className="truncate">{agenda.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
