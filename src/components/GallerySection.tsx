import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { GalleryItem } from '../types';
import { ImageLightboxModal } from './ImageLightboxModal';

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'tea' | 'coffee' | 'snacks' | 'vibe'>('all');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const filterTabs = [
    { key: 'all', label: 'All Photos' },
    { key: 'tea', label: 'Tea & Beverage' },
    { key: 'coffee', label: 'Filter Coffee' },
    { key: 'snacks', label: 'Crispy Snacks' },
    { key: 'vibe', label: 'Cafe Ambiance' },
  ];

  const handleNext = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((selectedItemIndex + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((selectedItemIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FFF8EF] relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4E8D5] text-[#4B2E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-[#6F4E37]" />
            <span>Visual Highlights</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#4B2E2B] leading-tight mb-4">
            Cafe Gallery
          </h2>

          <p className="text-base sm:text-lg text-[#222222]/80 font-light">
            A glimpse into our daily brewing, fresh bakery snacks, and friendly neighborhood atmosphere.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              id={`gallery-filter-${tab.key}`}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                filter === tab.key
                  ? 'bg-[#6F4E37] text-white shadow-md border border-[#C9A227]'
                  : 'bg-[#F4E8D5]/60 text-[#4B2E2B] hover:bg-[#F4E8D5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Responsive Masonry / Pinterest Style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setSelectedItemIndex(idx)}
              className="break-inside-avoid relative rounded-3xl overflow-hidden group cursor-pointer border border-[#F4E8D5] shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Hover overlay with caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold">
                  {item.category}
                </span>

                <h3 className="font-serif-heading font-bold text-xl text-[#FFF8EF] mt-1">
                  {item.title}
                </h3>

                <p className="text-xs text-[#F4E8D5] mt-1 line-clamp-2">
                  {item.caption}
                </p>

                <div className="mt-3 flex items-center gap-1 text-xs text-[#C9A227] font-semibold">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to view photo</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <ImageLightboxModal
        item={selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null}
        onClose={() => setSelectedItemIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
};
