import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Flame, Clock, HeartHandshake, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

export const About: React.FC = () => {
  const highlights = [
    { title: 'Freshly Brewed Tea', desc: 'Brewed continuously with fresh Assam leaves & crushed ginger/spices.', icon: Coffee },
    { title: 'Premium Coffee', desc: 'Rich South Indian chicory-blend filter coffee served hot & frothy.', icon: Flame },
    { title: 'Fresh Snacks Daily', desc: 'Crispy samosas, veg puffs, egg puffs & Osmania biscuits fresh from the oven.', icon: Sparkles },
    { title: 'Quick Service', desc: 'Hot, aromatic beverages and crispy bites served without long wait times.', icon: Clock },
    { title: 'Friendly Staff', desc: 'Courteous hospitality and warm greetings every time you step in.', icon: HeartHandshake },
    { title: 'Comfortable Atmosphere', desc: 'Clean, relaxed neighborhood vibe next to Maruti True Value Showroom.', icon: ShieldCheck },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FFF8EF] relative overflow-hidden">
      
      {/* Subtle Background Accent Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4E8D5]/60 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image & Location Frame Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Decorative Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#6F4E37]">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000"
                  alt="Subba Rao Cafe Alwal seating & warm ambiance"
                  className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white p-2">
                  <p className="text-xs font-semibold text-[#C9A227] uppercase tracking-wider">Locally Owned & Cherished</p>
                  <p className="text-sm font-medium text-white/90 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#C9A227] shrink-0" />
                    Alwal, Hyderabad (Near Maruti True Value)
                  </p>
                </div>
              </div>

              {/* Overlapping Secondary Image Card */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 w-44 sm:w-52 rounded-2xl overflow-hidden border-4 border-[#FFF8EF] shadow-2xl hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600"
                  alt="Hot South Indian filter coffee"
                  className="w-full h-36 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Experience Stamp */}
              <div className="absolute -top-6 -left-4 bg-[#6F4E37] text-[#FFF8EF] px-5 py-3 rounded-2xl shadow-xl border border-[#C9A227]/40">
                <p className="text-xs uppercase font-bold text-[#C9A227]">Every Order</p>
                <p className="text-lg font-bold font-serif-heading">Freshly Prepared</p>
              </div>

            </div>
          </motion.div>

          {/* Text Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7"
          >
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4E8D5] text-[#4B2E2B] text-xs font-bold uppercase tracking-wider mb-4 border border-[#C4A482]/30">
              <Coffee className="w-3.5 h-3.5 text-[#6F4E37]" />
              <span>About Our Cafe</span>
            </div>

            <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#4B2E2B] leading-tight mb-6">
              The Taste Hyderabad <span className="text-[#6F4E37] italic">Loves</span>
            </h2>

            <p className="text-base sm:text-lg text-[#222222]/80 leading-relaxed mb-8">
              <strong>Subba Rao Cafe (సుబ్బా రావు కేఫ్)</strong> is a welcoming neighborhood café known for its flavorful tea, fresh coffee, delicious snacks, and warm hospitality. Whether it's your morning chai, evening coffee, or a quick snack break, every order is served fresh with care right here in Alwal.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-[#F4E8D5] shadow-sm hover:shadow-md hover:border-[#C9A227]/50 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FFF8EF] border border-[#F4E8D5] text-[#6F4E37] flex items-center justify-center mb-3 group-hover:bg-[#6F4E37] group-hover:text-white transition-colors">
                      <IconComponent className="w-5 h-5 text-[#C9A227]" />
                    </div>
                    <h3 className="font-bold text-[#4B2E2B] text-base mb-1 group-hover:text-[#6F4E37] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#222222]/70 leading-normal">
                      {item.desc}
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
