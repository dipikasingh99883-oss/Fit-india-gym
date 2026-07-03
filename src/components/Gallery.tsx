/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_DATA } from '../data';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Interior', 'Strength', 'Cardio', 'Facilities', 'Equipment'];

  // Filter gallery items
  const filteredItems = activeFilter === 'All'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === activeFilter);

  const openLightbox = (id: string) => {
    const index = GALLERY_DATA.findIndex(item => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null) return;
    
    let newIndex = direction === 'next' ? lightboxIndex + 1 : lightboxIndex - 1;
    if (newIndex >= GALLERY_DATA.length) {
      newIndex = 0;
    } else if (newIndex < 0) {
      newIndex = GALLERY_DATA.length - 1;
    }
    setLightboxIndex(newIndex);
  };

  return (
    <section id="gallery" className="relative py-28 bg-[#0B0B0B] overflow-hidden border-t border-white/5">
      {/* Visual background details */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#FF8A00]/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#FF8A00] text-xs font-mono tracking-widest uppercase mb-4"
          >
            <span>Virtual Tour</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Inside{' '}
            <span className="inline-block font-extrabold uppercase">
              <span className="text-white">Fit </span>
              <span className="text-[#FF8A00]">In</span>
              <span className="text-white">D</span>
              <span className="text-[#22C55E]">ia</span>
              <span className="text-white"> Gym</span>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed"
          >
            Inspect our ultra-premium facilities, elite weight racks, cardio consoles, 
            and continuous high-flow cooling ducts. Click on any photo to open full view.
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-[#FF8A00] to-[#E31B23] text-white shadow-[0_4px_12px_rgba(255,138,0,0.25)]'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5 hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Modern Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 cursor-pointer bg-[#151515] border border-white/5 shadow-lg shadow-black/40"
                onClick={() => openLightbox(item.id)}
              >
                {/* Gym Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300"></div>

                {/* Floating content details (Slide-up on hover) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF8A00] mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.category}
                  </span>
                  <h4 className="font-display text-lg font-bold text-white tracking-tight leading-snug group-hover:text-white transition-colors">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs text-gray-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Fit India Gym Deluxe Assets
                  </p>
                </div>

                {/* Corner Maximize Icon indicator */}
                <div className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 size={14} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10 select-none"
          >
            {/* Close Button */}
            <button
              id="lightbox-close"
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors z-50"
            >
              <X size={22} />
            </button>

            {/* Previous Image Navigation */}
            <button
              id="lightbox-prev"
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors z-40"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Main Lightbox Content */}
            <div className="max-w-5xl w-full flex flex-col items-center">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden bg-[#151515] border border-white/10 shadow-2xl w-full max-h-[70vh] flex items-center justify-center"
              >
                <img
                  src={GALLERY_DATA[lightboxIndex].imageUrl}
                  alt={GALLERY_DATA[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Lightbox Information Details */}
              <div className="mt-6 text-center">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF8A00]">
                  {GALLERY_DATA[lightboxIndex].category}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                  {GALLERY_DATA[lightboxIndex].title}
                </h3>
                <p className="font-sans text-sm text-gray-400 mt-2">
                  Image {lightboxIndex + 1} of {GALLERY_DATA.length} • Fit India Gym Luxury Standards
                </p>
              </div>
            </div>

            {/* Next Image Navigation */}
            <button
              id="lightbox-next"
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors z-40"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
