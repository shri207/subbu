import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Coffee, Utensils, ChevronDown, Award } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      
      {/* Background Image with Dark & Warm Coffee Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=2000"
          alt="Freshly brewed chai being poured with steam"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110"
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlays for readability and luxury tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#4B2E2B]/80 to-black/60" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#222222]/40 to-black/90" />
      </div>

      {/* Floating Steam FX Elements */}
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 z-10 pointer-events-none flex gap-8 opacity-75">
        <div className="w-4 h-24 bg-white/30 rounded-full blur-md animate-steam-1" />
        <div className="w-6 h-28 bg-white/20 rounded-full blur-lg animate-steam-2" />
        <div className="w-5 h-20 bg-white/25 rounded-full blur-md animate-steam-3" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white mt-8">
        
        {/* Badge / Tagline pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6F4E37]/80 backdrop-blur-md border border-[#C9A227]/50 text-xs sm:text-sm font-semibold text-[#FFF8EF] shadow-lg mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
          <span>Alwal's Favorite Neighborhood Cafe</span>
          <span className="text-[#C9A227] font-telugu ml-1">({BRAND_INFO.teluguName})</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-serif-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FFF8EF] leading-[1.15] mb-6 drop-shadow-md"
        >
          Every Sip Feels Like <span className="text-[#C9A227] italic">Home</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg sm:text-2xl font-light text-[#F4E8D5] max-w-3xl mx-auto mb-10 leading-relaxed drop-shadow-sm"
        >
          Fresh Tea • Premium Coffee • Crispy Snacks • Friendly Hospitality
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <a
            href="#visit"
            id="hero-visit-today-btn"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C9A227] text-[#222222] font-bold text-base hover:bg-[#E5BC35] shadow-xl hover:shadow-[#C9A227]/30 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <MapPin className="w-5 h-5 text-[#222222]" />
            <span>Visit Today</span>
          </a>

          <a
            href="#menu"
            id="hero-explore-menu-btn"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF8EF] border border-white/30 backdrop-blur-md font-semibold text-base transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <Utensils className="w-5 h-5 text-[#C9A227]" />
            <span>Explore Menu</span>
          </a>
        </motion.div>

        {/* Floating Google Review Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-black/50 backdrop-blur-md border border-[#C9A227]/30 shadow-2xl text-left"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#C9A227]/20 border border-[#C9A227]">
            <Star className="w-6 h-6 fill-[#C9A227] text-[#C9A227]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold text-white leading-none">4.8</span>
              <div className="flex text-[#C9A227]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#C9A227]" />
                ))}
              </div>
            </div>
            <p className="text-xs text-[#F4E8D5] mt-0.5">34+ Google Reviews in Alwal</p>
          </div>
        </motion.div>

      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-white/60 animate-bounce">
        <a href="#about" aria-label="Scroll down to About section">
          <ChevronDown className="w-7 h-7" />
        </a>
      </div>
    </section>
  );
};
