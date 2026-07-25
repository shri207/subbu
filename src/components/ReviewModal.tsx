import React, { useState } from 'react';
import { X, Star, MessageSquare } from 'lucide-react';
import { Review } from '../types';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Review) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, onAddReview }) => {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [favoriteItem, setFavoriteItem] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      author: author.trim(),
      rating,
      date: 'Just now',
      comment: comment.trim(),
      favoriteItem: favoriteItem.trim() || 'Masala Tea',
    };

    onAddReview(newReview);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FFF8EF] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-[#F4E8D5] animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-[#6F4E37] text-white flex items-center justify-between border-b border-[#C9A227]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C9A227] text-black flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-heading font-bold text-xl text-[#FFF8EF]">Write a Review</h3>
              <p className="text-xs text-[#F4E8D5]/80">Share your experience at Subba Rao Cafe</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Star Rating selector */}
          <div>
            <label className="block text-xs font-bold text-[#4B2E2B] uppercase tracking-wider mb-2">
              Your Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`w-7 h-7 ${
                      (hoverRating || rating) >= star
                        ? 'fill-[#C9A227] text-[#C9A227]'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-sm font-bold text-[#6F4E37] ml-2">
                {rating} / 5 Stars
              </span>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-[#4B2E2B] uppercase tracking-wider mb-1">
              Your Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rajesh Kumar"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C4A482]/40 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

          {/* Favorite Item */}
          <div>
            <label className="block text-xs font-bold text-[#4B2E2B] uppercase tracking-wider mb-1">
              Favorite Beverage or Snack (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Masala Tea & Egg Puff"
              value={favoriteItem}
              onChange={(e) => setFavoriteItem(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C4A482]/40 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

          {/* Review Text */}
          <div>
            <label className="block text-xs font-bold text-[#4B2E2B] uppercase tracking-wider mb-1">
              Your Review *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Tell us about the tea, coffee, snacks, and hospitality..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C4A482]/40 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-[#F4E8D5] text-[#4B2E2B] font-bold text-xs hover:bg-[#C4A482]/30"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#6F4E37] text-white font-bold text-xs hover:bg-[#4B2E2B] shadow-md transition-all"
            >
              Submit Review
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
