import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { MenuSection } from './components/MenuSection';
import { ChaiCalculatorModal, WishlistItem } from './components/ChaiCalculatorModal';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { ExperienceSection } from './components/ExperienceSection';
import { VisitUsSection } from './components/VisitUsSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { MenuItem } from './types';

export default function App() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const handleAddToWishlist = (item: MenuItem) => {
    setWishlistItems((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setWishlistItems((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as WishlistItem[]
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setWishlistItems((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const handleClearAll = () => {
    setWishlistItems([]);
  };

  const totalWishlistCount = wishlistItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const wishlistIds = wishlistItems.map((i) => i.item.id);

  return (
    <div className="min-h-screen bg-[#FFF8EF] text-[#222222] font-sans antialiased overflow-x-hidden">
      {/* Header & Navigation */}
      <Navbar
        wishlistCount={totalWishlistCount}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <MenuSection
          onAddToWishlist={handleAddToWishlist}
          wishlistIds={wishlistIds}
        />
        <WhyChooseUs />
        <ReviewsSection />
        <GallerySection />
        <ExperienceSection />
        <VisitUsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Floating Quick Action Buttons */}
      <FloatingActions />

      {/* Order Estimator / Wishlist Drawer Modal */}
      <ChaiCalculatorModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
