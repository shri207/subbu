import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation, Compass, ExternalLink, CheckCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

export const VisitUsSection: React.FC = () => {
  return (
    <section id="visit" className="py-20 sm:py-28 bg-[#FFF8EF] relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4E8D5] text-[#4B2E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-[#6F4E37]" />
            <span>Convenient Location</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#4B2E2B] leading-tight mb-4">
            Visit Us Today
          </h2>

          <p className="text-base sm:text-lg text-[#222222]/80 font-light">
            Conveniently located in Bhimrao Nagar, Alwal, right next to Maruti True Value Showroom.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-white border border-[#F4E8D5] shadow-md hover:shadow-xl transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF8EF] text-[#6F4E37] flex items-center justify-center mb-4 border border-[#F4E8D5]">
                <MapPin className="w-6 h-6 text-[#C9A227]" />
              </div>

              <h3 className="font-bold text-[#4B2E2B] text-lg mb-2">Our Location</h3>
              <p className="text-sm text-[#222222]/80 leading-relaxed font-medium">
                {BRAND_INFO.address.line1}<br />
                {BRAND_INFO.address.line2}<br />
                {BRAND_INFO.address.city}, {BRAND_INFO.address.state} {BRAND_INFO.address.pincode}
              </p>

              <div className="mt-4 pt-3 border-t border-[#F4E8D5] text-xs text-[#6F4E37] font-semibold flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Landmark: Next to Maruti True Value Showroom</span>
              </div>
            </div>

            {/* Phone & Hours Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-[#F4E8D5] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#FFF8EF] text-[#6F4E37] flex items-center justify-center mb-3">
                  <Phone className="w-5 h-5 text-[#C9A227]" />
                </div>
                <h4 className="font-bold text-[#4B2E2B] text-sm mb-1">Phone</h4>
                <a
                  href={`tel:${BRAND_INFO.phoneClean}`}
                  className="text-sm font-bold text-[#6F4E37] hover:underline"
                >
                  {BRAND_INFO.phone}
                </a>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-[#F4E8D5] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#FFF8EF] text-[#6F4E37] flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-[#C9A227]" />
                </div>
                <h4 className="font-bold text-[#4B2E2B] text-sm mb-1">Opening Hours</h4>
                <p className="text-xs text-[#222222]/80 font-semibold">
                  {BRAND_INFO.openingHours}
                </p>
              </div>

            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                id="visit-get-directions-btn"
                className="flex-1 py-4 px-6 rounded-2xl bg-[#6F4E37] text-white font-bold text-sm hover:bg-[#4B2E2B] shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Navigation className="w-4 h-4 text-[#C9A227]" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href={`tel:${BRAND_INFO.phoneClean}`}
                id="visit-call-now-btn"
                className="flex-1 py-4 px-6 rounded-2xl bg-[#F4E8D5] text-[#4B2E2B] font-bold text-sm hover:bg-[#C4A482]/40 border border-[#C4A482]/40 flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-[#6F4E37]" />
                <span>Call Now</span>
              </a>
            </div>

          </motion.div>

          {/* Embedded Google Maps / Custom Map Container */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 h-[460px] rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative bg-[#F4E8D5]"
          >
            {/* Embedded Google Maps Iframe */}
            <iframe
              title="Subba Rao Cafe Alwal Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.289196932408!2d78.5028!3d17.5025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9a7a9a1d4b65%3A0x6b4e78a2d2a4b8f0!2sAlwal%2C%20Secunderabad%2C%20Telangana%20500010!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-120"
            />

            {/* Custom Location Overlay Banner */}
            <div className="absolute top-4 left-4 bg-[#6F4E37] text-white px-4 py-2.5 rounded-2xl shadow-xl border border-[#C9A227]/40 text-xs font-bold flex items-center gap-2 pointer-events-none">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9A227] animate-ping" />
              <span>Subba Rao Cafe (Next to Maruti True Value, Alwal)</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
