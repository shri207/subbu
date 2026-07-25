import React from 'react';
import { motion } from 'motion/react';
import {
  Coffee,
  Award,
  Zap,
  Sparkles,
  ShieldCheck,
  Smile,
  Users,
  HeartHandshake
} from 'lucide-react';
import { WHY_US_FEATURES } from '../data/cafeData';

export const WhyChooseUs: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Coffee,
    Award,
    Zap,
    Sparkles,
    ShieldCheck,
    Smile,
    Users,
    HeartHandshake,
  };

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-[#FFF8EF] relative overflow-hidden">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#C9A227]/10 rounded-full blur-3xl -z-10 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#6F4E37]/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4E8D5] text-[#4B2E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <HeartHandshake className="w-3.5 h-3.5 text-[#6F4E37]" />
            <span>Our Commitment</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#4B2E2B] leading-tight mb-4">
            Why Customers Love Us
          </h2>

          <p className="text-base sm:text-lg text-[#222222]/80 font-light">
            Crafting memorable daily tea breaks for Alwal residents with quality, warmth, and consistency.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_US_FEATURES.map((feature, index) => {
            const IconComponent = iconMap[feature.iconName] || Coffee;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-6 rounded-3xl bg-white border border-[#F4E8D5] shadow-sm hover:shadow-xl hover:border-[#C9A227] transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF8EF] border border-[#F4E8D5] text-[#6F4E37] flex items-center justify-center mb-5 group-hover:bg-[#6F4E37] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <IconComponent className="w-6 h-6 text-[#C9A227] group-hover:text-[#FFF8EF] transition-colors" />
                  </div>

                  <h3 className="font-bold text-[#4B2E2B] text-lg mb-2 group-hover:text-[#6F4E37] transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#222222]/75 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4E8D5]/60 flex items-center justify-between text-xs font-semibold text-[#6F4E37]">
                  <span>Subba Rao Quality</span>
                  <span className="text-[#C9A227]">✓</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
