import React from 'react';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { GalleryItem } from '../types';

interface ImageLightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        onClick={onPrev}
        className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Container */}
      <div className="max-w-4xl w-full bg-[#FFF8EF] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-[#C9A227]/40 max-h-[90vh]">
        
        <div className="md:w-2/3 bg-black flex items-center justify-center overflow-hidden min-h-[300px]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain max-h-[70vh]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="md:w-1/3 p-6 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-[#6F4E37] text-white text-[10px] font-bold uppercase tracking-wider">
              {item.category}
            </span>

            <h3 className="font-serif-heading font-bold text-2xl text-[#4B2E2B] mt-3 mb-2">
              {item.title}
            </h3>

            <p className="text-sm text-[#222222]/80 leading-relaxed">
              {item.caption}
            </p>
          </div>

          <div className="pt-4 border-t border-[#F4E8D5] mt-6">
            <p className="text-xs text-[#6F4E37] font-bold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
              Subba Rao Cafe, Alwal
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
