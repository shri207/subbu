import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Heart, Sparkles, Star, Smile, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

export const ExperienceSection: React.FC = () => {
  const stats = [
    { label: 'Happy Reviews', value: BRAND_INFO.stats.reviewsCount, icon: Smile },
    { label: 'Google Rating', value: `${BRAND_INFO.stats.googleRating}★`, icon: Star },
    { label: 'Freshly Prepared', value: BRAND_INFO.stats.freshPrepared, icon: Sparkles },
    { label: 'Daily Cups Served', value: BRAND_INFO.stats.cupsServedDaily, icon: Coffee },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#4B2E2B] text-white relative overflow-hidden">
      
      {/* Decorative Warm Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6F4E37]/30 rounded-full blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Premium Cafe Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border-4 border-[#C9A227]/40 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200"
                alt="Subba Rao Cafe customers enjoying chai & conversation"
                className="w-full h-[450px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Overlapping Floating Quote Card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#FFF8EF]/95 backdrop-blur-md text-[#222222] border border-[#C9A227]/50 shadow-2xl">
                <p className="font-serif-heading font-bold text-lg text-[#4B2E2B] mb-1">
                  "Every visitor is treated like family."
                </p>
                <p className="text-xs text-[#6F4E37] font-semibold">
                  — Subba Rao Cafe Hospitality Guarantee
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Headline & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6F4E37] text-[#FFF8EF] text-xs font-bold uppercase tracking-wider mb-4 border border-[#C9A227]/40">
                <Heart className="w-3.5 h-3.5 text-[#C9A227]" />
                <span>The Subba Rao Experience</span>
              </div>

              <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#FFF8EF] leading-tight mb-6">
                More Than Just <span className="text-[#C9A227] italic">Tea</span>
              </h2>

              <p className="text-base sm:text-lg text-[#F4E8D5]/90 font-light leading-relaxed">
                Enjoy a peaceful environment, freshly prepared beverages, delicious snacks, and genuine hospitality that keeps customers coming back every single day.
              </p>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-4">
              {stats.map((stat, idx) => {
                const IconComp = stat.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#C9A227] transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-bold font-serif-heading text-[#C9A227]">
                        {stat.value}
                      </span>
                      <IconComp className="w-5 h-5 text-white/60 group-hover:text-[#C9A227] transition-colors" />
                    </div>
                    <p className="text-xs font-semibold text-[#F4E8D5]/80 uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
