import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="testimonials-header">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full">
            Tanggapan Wali Murid
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Apa Kata Orang Tua Murid?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Ulasan jujur dan cerita inspiratif langsung dari para ayah dan bunda yang telah mempercayakan pendidikan usia dini putra-putrinya kepada kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              className="bg-neutral-light border border-gray-100 p-6 sm:p-8 rounded-3xl relative flex flex-col justify-between card-shadow"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              id={`testi-card-${test.id}`}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-soft shrink-0" />

              <div className="space-y-4 relative z-10">
                {/* Rating stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-accent-gold text-accent-gold" />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  &ldquo;{test.text}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-gray-200/50">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border border-gray-100 bg-gray-50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-black text-primary-dark leading-none">
                    {test.name}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-bold mt-1">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
