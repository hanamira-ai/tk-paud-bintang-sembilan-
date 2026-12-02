import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'semua' | 'kegiatan_harian' | 'mpls' | 'acara_tahunan'>('semua');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'semua', label: 'Semua' },
    { id: 'kegiatan_harian', label: 'Kegiatan Harian' },
    { id: 'mpls', label: 'MPLS' },
    { id: 'acara_tahunan', label: 'Acara Tahunan' },
  ];

  const filteredItems = filter === 'semua'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <section id="galeri" className="py-24 bg-neutral-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4" id="gallery-header">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full">
            Dokumentasi Sekolah
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Galeri Kegiatan Siswa
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Potret keceriaan, kemandirian, dan khidmat ibadah harian santri-santri cilik TK/PAUD Bintang Sembilan dalam melakoni aktivitas harian.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" id="gallery-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all duration-200 cursor-pointer ${
                filter === cat.id
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary/40 hover:text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-3 rounded-3xl border border-gray-100 card-shadow group cursor-pointer relative overflow-hidden"
                onClick={() => setActivePhoto(item)}
              >
                {/* Photo frame wrapper */}
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 transform scale-90 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-3">
                  <span className="text-[10px] font-black uppercase text-primary tracking-wider">
                    {item.category === 'mpls' ? 'MPLS' : item.category === 'kegiatan_harian' ? 'Kegiatan Harian' : 'Acara Tahunan'}
                  </span>
                  <h4 className="text-sm font-extrabold text-primary-dark mt-1 truncate">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state if no images */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-gray-400 space-y-2">
            <ImageIcon className="w-12 h-12 mx-auto stroke-1" />
            <p className="text-sm">Dokumentasi kategori ini belum tersedia.</p>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setActivePhoto(null)}
            id="gallery-lightbox"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-6 right-6 text-white hover:text-gray-300 bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors cursor-pointer border border-white/10"
              aria-label="Tutup"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              className="max-w-4xl w-full bg-white/5 p-2 rounded-3xl overflow-hidden relative border border-white/10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()} // stop close on container click
            >
              <div className="aspect-16/10 sm:aspect-16/9 bg-black rounded-2xl overflow-hidden">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 sm:p-6 text-white space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-accent-gold">
                  {activePhoto.category === 'keagamaan' ? 'Keagamaan Aswaja' : activePhoto.category === 'akademik' ? 'Akademik / Sains' : activePhoto.category === 'kreativitas' ? 'Seni Kreatif' : 'Olahraga Jasmani'}
                </span>
                <h4 className="text-base sm:text-lg font-extrabold tracking-tight">
                  {activePhoto.title}
                </h4>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
