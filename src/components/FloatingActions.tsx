import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Navigation, ArrowUp } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Subba Rao Cafe! I would like to know today's fresh snack items and timing.`
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Container with pointer events */}
      <div className="flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Call Quick Action */}
        <a
          href={`tel:${BRAND_INFO.phoneClean}`}
          id="floating-call-btn"
          aria-label="Call Subba Rao Cafe"
          className="w-12 h-12 rounded-full bg-[#6F4E37] text-white flex items-center justify-center shadow-2xl border-2 border-[#C9A227] hover:scale-110 active:scale-95 transition-all group relative"
          title="Call Now"
        >
          <Phone className="w-5 h-5 text-[#C9A227] group-hover:rotate-12 transition-transform" />
          <span className="absolute right-14 bg-[#222222] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            Call Cafe
          </span>
        </a>

        {/* WhatsApp Quick Action */}
        <a
          href={`https://wa.me/${BRAND_INFO.phoneClean}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          id="floating-whatsapp-btn"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-2xl border-2 border-white hover:scale-110 active:scale-95 transition-all group relative"
          title="WhatsApp Chat"
        >
          <MessageSquare className="w-5 h-5 fill-white text-emerald-600 group-hover:scale-110 transition-transform" />
          <span className="absolute right-14 bg-[#222222] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            WhatsApp Us
          </span>
        </a>

        {/* Directions Quick Action */}
        <a
          href={BRAND_INFO.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          id="floating-directions-btn"
          aria-label="Get Directions"
          className="w-12 h-12 rounded-full bg-[#4B2E2B] text-white flex items-center justify-center shadow-2xl border-2 border-[#C9A227] hover:scale-110 active:scale-95 transition-all group relative"
          title="Get Directions"
        >
          <Navigation className="w-5 h-5 text-[#C9A227] group-hover:-rotate-45 transition-transform" />
          <span className="absolute right-14 bg-[#222222] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            Directions
          </span>
        </a>

        {/* Back to Top */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            id="floating-back-to-top-btn"
            aria-label="Back to Top"
            className="w-11 h-11 rounded-full bg-white text-[#4B2E2B] border border-[#C4A482]/50 flex items-center justify-center shadow-xl hover:bg-[#F4E8D5] hover:scale-110 active:scale-95 transition-all mt-1"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5 text-[#6F4E37]" />
          </button>
        )}

      </div>

    </div>
  );
};
