import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Search, Plus, Check, Flame, Leaf, Sparkles, Filter } from 'lucide-react';
import { MENU_ITEMS } from '../data/cafeData';
import { MenuItem, MenuItemCategory } from '../types';

interface MenuSectionProps {
  onAddToWishlist: (item: MenuItem) => void;
  wishlistIds: string[];
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToWishlist, wishlistIds }) => {
  const [activeCategory, setActiveCategory] = useState<MenuItemCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { key: MenuItemCategory; label: string; icon: string }[] = [
    { key: 'all', label: 'All Items', icon: '✨' },
    { key: 'tea', label: 'Tea', icon: '☕' },
    { key: 'coffee', label: 'Coffee', icon: '🥤' },
    { key: 'cold', label: 'Cold Drinks', icon: '🥛' },
    { key: 'snacks', label: 'Fresh Snacks', icon: '🥐' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.teluguName && item.teluguName.includes(searchQuery)) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#F4E8D5]/40 relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6F4E37] text-[#FFF8EF] text-xs font-bold uppercase tracking-wider mb-3">
            <Coffee className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Handcrafted Delights</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#4B2E2B] leading-tight mb-4">
            Popular Menu
          </h2>

          <p className="text-base sm:text-lg text-[#222222]/80 font-light">
            Brewed fresh on order with high quality ingredients and authentic recipes.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                id={`menu-category-btn-${cat.key}`}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeCategory === cat.key
                    ? 'bg-[#6F4E37] text-white shadow-md border border-[#C9A227]'
                    : 'bg-white text-[#4B2E2B] hover:bg-[#FFF8EF] border border-[#F4E8D5]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search tea, coffee, samosa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="menu-search-input"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#C4A482]/40 text-xs sm:text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#6F4E37] focus:border-transparent shadow-sm"
            />
            <Search className="w-4 h-4 text-[#6F4E37]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#F4E8D5] max-w-md mx-auto">
            <Filter className="w-10 h-10 text-[#6F4E37]/40 mx-auto mb-3" />
            <p className="text-base font-bold text-[#4B2E2B]">No items match your search</p>
            <p className="text-xs text-[#222222]/60 mt-1">Try clearing filters or search term.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#6F4E37] text-white font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredItems.map((item) => {
                const isAdded = wishlistIds.includes(item.id);
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={item.id}
                    className="bg-white rounded-3xl overflow-hidden border border-[#F4E8D5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
                  >
                    {/* Item Image Container */}
                    <div className="relative h-48 sm:h-52 overflow-hidden bg-[#F4E8D5]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                        {item.isPopular && (
                          <span className="px-2.5 py-1 rounded-full bg-[#C9A227] text-black font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-md">
                            <Sparkles className="w-3 h-3 fill-black" />
                            Popular
                          </span>
                        )}
                        {item.isVeg && (
                          <span className="px-2 py-1 rounded-full bg-emerald-700 text-white font-bold text-[10px] flex items-center gap-0.5 shadow-md">
                            <Leaf className="w-3 h-3" />
                            100% Veg
                          </span>
                        )}
                        {item.containsEgg && (
                          <span className="px-2 py-1 rounded-full bg-amber-700 text-white font-bold text-[10px] shadow-md">
                            Contains Egg
                          </span>
                        )}
                      </div>

                      {/* Price Tag Overlay */}
                      <div className="absolute bottom-3 right-3 bg-[#4B2E2B] text-[#FFF8EF] px-3.5 py-1.5 rounded-2xl font-bold text-base shadow-lg border border-[#C9A227]/40 flex items-center gap-0.5">
                        <span className="text-xs text-[#C9A227]">₹</span>
                        <span>{item.price}</span>
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-bold text-[#4B2E2B] text-lg leading-snug group-hover:text-[#6F4E37] transition-colors">
                            {item.name}
                          </h3>
                        </div>

                        {item.teluguName && (
                          <p className="text-xs font-telugu text-[#6F4E37] font-semibold mb-2">
                            {item.teluguName}
                          </p>
                        )}

                        <p className="text-xs text-[#222222]/75 line-clamp-2 leading-relaxed mb-4">
                          {item.description}
                        </p>
                      </div>

                      {/* Action / Add to Order Estimator */}
                      <div className="pt-3 border-t border-[#F4E8D5] flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#6F4E37]/70">
                          Freshly prepared
                        </span>

                        <button
                          onClick={() => onAddToWishlist(item)}
                          id={`add-item-btn-${item.id}`}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                            isAdded
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'bg-[#FFF8EF] text-[#4B2E2B] hover:bg-[#6F4E37] hover:text-white border border-[#C4A482]/40'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-white" />
                              <span>In Estimator</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 text-[#C9A227]" />
                              <span>Add to Estimate</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
};
