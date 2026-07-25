import React from 'react';
import { Coffee, Phone, MapPin, Clock, Heart, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#222222] text-[#F4E8D5] pt-16 pb-12 border-t border-[#4B2E2B] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#6F4E37] text-white flex items-center justify-center border border-[#C9A227]">
                <Coffee className="w-5 h-5 text-[#FFF8EF]" />
              </div>
              <div>
                <h3 className="font-serif-heading text-2xl font-bold text-white tracking-tight">
                  Subba Rao Cafe
                </h3>
                <p className="text-xs font-telugu text-[#C9A227] font-semibold">
                  {BRAND_INFO.teluguName}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#F4E8D5]/70 max-w-sm leading-relaxed">
              "{BRAND_INFO.tagline}"<br />
              Alwal's cozy neighborhood café serving freshly brewed tea, authentic filter coffee, crispy snacks, and heartfelt hospitality daily.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-[#C9A227]">
              <span>⭐ 4.8 Rating</span>
              <span>•</span>
              <span>34+ Happy Reviews</span>
              <span>•</span>
              <span>Alwal, Hyderabad</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#C9A227] pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#F4E8D5]/80">
              <li>
                <a href="#hero" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>About Cafe</span>
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>Popular Menu</span>
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>Why Choose Us</span>
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>Customer Reviews</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>Cafe Gallery</span>
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#C9A227] transition-colors flex items-center gap-1">
                  <span>Contact & Map</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#C9A227] pl-3">
              Visit Us
            </h4>

            <div className="space-y-3 text-xs sm:text-sm text-[#F4E8D5]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>
                  Next to Maruti True Value Showroom, Bhimrao Nagar, Alwal, Hyderabad, Telangana 500010
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
                <a href={`tel:${BRAND_INFO.phoneClean}`} className="hover:text-[#C9A227] font-semibold">
                  {BRAND_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span>{BRAND_INFO.openingHours}</span>
              </div>

              <div className="pt-2">
                <a
                  href={BRAND_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-xs font-bold text-white hover:bg-[#C9A227] hover:text-black transition-all"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F4E8D5]/60 gap-4">
          <p>© 2026 Subba Rao Cafe (సుబ్బా రావు కేఫ్). All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for Tea & Coffee Lovers in Alwal, Hyderabad</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
