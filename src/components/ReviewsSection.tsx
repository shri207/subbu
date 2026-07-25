import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, PlusCircle, CheckCircle2, MessageSquare } from 'lucide-react';
import { CUSTOMER_REVIEWS, BRAND_INFO } from '../data/cafeData';
import { Review } from '../types';
import { ReviewModal } from './ReviewModal';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(CUSTOMER_REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);

  const handleAddReview = (newReview: Review) => {
    setReviews([newReview, ...reviews]);
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#F4E8D5]/50 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6F4E37] text-white text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-[#C9A227] text-[#C9A227]" />
            <span>Customer Love</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#4B2E2B] leading-tight mb-4">
            What Alwal Says About Us
          </h2>

          <p className="text-base sm:text-lg text-[#222222]/80 font-light">
            Real feedback from our cherished daily tea & coffee regulars.
          </p>

          {/* Rating Summary Banner */}
          <div className="mt-8 inline-flex items-center gap-6 px-8 py-4 rounded-3xl bg-white border border-[#C4A482]/40 shadow-md">
            <div className="flex items-center gap-3 border-r border-[#F4E8D5] pr-6">
              <span className="text-4xl font-bold font-serif-heading text-[#4B2E2B]">⭐ 4.8</span>
              <div className="text-left">
                <div className="flex text-[#C9A227]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A227]" />
                  ))}
                </div>
                <p className="text-xs text-[#6F4E37] font-semibold mt-0.5">Google Rating</p>
              </div>
            </div>

            <div className="text-left">
              <p className="text-2xl font-bold text-[#4B2E2B]">34+ Reviews</p>
              <p className="text-xs text-[#6F4E37] font-semibold">100% Verified Customers</p>
            </div>

            <button
              onClick={() => setModalOpen(true)}
              id="write-a-review-btn"
              className="ml-2 hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#6F4E37] text-white text-xs font-bold hover:bg-[#4B2E2B] transition-colors shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-[#C9A227]" />
              <span>Write a Review</span>
            </button>
          </div>

          <div className="mt-4 sm:hidden">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#6F4E37] text-white text-xs font-bold"
            >
              <PlusCircle className="w-4 h-4 text-[#C9A227]" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Glassmorphism Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-white/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                <Quote className="w-8 h-8 text-[#C9A227]/30 absolute top-5 right-5 group-hover:text-[#C9A227]/60 transition-colors" />

                {/* Rating Stars */}
                <div className="flex text-[#C9A227] mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A227]" />
                  ))}
                </div>

                <p className="text-sm text-[#222222]/85 italic leading-relaxed mb-6">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#F4E8D5] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#4B2E2B] text-sm flex items-center gap-1.5">
                    {review.author}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  {review.favoriteItem && (
                    <p className="text-[11px] text-[#6F4E37] font-medium mt-0.5">
                      Loves: {review.favoriteItem}
                    </p>
                  )}
                </div>

                <span className="text-[11px] text-gray-400 font-medium">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <ReviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddReview={handleAddReview}
      />
    </section>
  );
};
