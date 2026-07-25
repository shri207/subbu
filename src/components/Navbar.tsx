import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Coffee, ShoppingBag, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/cafeData';

interface NavbarProps {
  wishlistCount: number;
  onOpenWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ wishlistCount, onOpenWishlist }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#visit' },
  ];

  return (
    <header
      id="main-nav-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF8EF]/90 backdrop-blur-md shadow-md py-3 border-b border-[#F4E8D5]'
          : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#hero"
            id="nav-logo-link"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-full bg-[#6F4E37] text-[#FFF8EF] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform border-2 border-[#C9A227]">
              <Coffee className="w-6 h-6 text-[#FFF8EF]" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif-heading text-xl sm:text-2xl font-bold tracking-tight leading-none ${
                  isScrolled ? 'text-[#4B2E2B]' : 'text-white'
                }`}
              >
                Subba Rao Cafe
              </span>
              <span className="text-xs font-telugu text-[#C9A227] font-semibold tracking-wider mt-0.5">
                {BRAND_INFO.teluguName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                id={`nav-item-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={`text-sm font-medium transition-colors hover:text-[#C9A227] relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C9A227] hover:after:w-full after:transition-all ${
                  isScrolled ? 'text-[#222222]' : 'text-white/95'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Quick Bill Estimator / Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              id="open-wishlist-btn"
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-all border ${
                isScrolled
                  ? 'bg-[#F4E8D5] text-[#4B2E2B] border-[#C4A482] hover:bg-[#6F4E37] hover:text-white'
                  : 'bg-white/15 text-white border-white/20 backdrop-blur-md hover:bg-white/25'
              }`}
              title="Estimate Your Tea & Snack Order"
            >
              <ShoppingBag className="w-4 h-4 text-[#C9A227]" />
              <span className="hidden sm:inline">Order Estimator</span>
              {wishlistCount > 0 && (
                <span className="bg-[#C9A227] text-black font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center -mr-1">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Call Now CTA */}
            <a
              href={`tel:${BRAND_INFO.phoneClean}`}
              id="nav-call-now-cta"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#6F4E37] text-[#FFF8EF] hover:bg-[#4B2E2B] border border-[#C9A227]/40 shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-4 h-4 text-[#C9A227]" />
              <span>Call Now</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              className={`p-2 rounded-lg lg:hidden transition-colors ${
                isScrolled ? 'text-[#222222] hover:bg-[#F4E8D5]' : 'text-white hover:bg-white/20'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF8EF] border-b border-[#F4E8D5] shadow-xl px-4 pt-4 pb-6 mt-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#4B2E2B] hover:text-[#C9A227] px-3 py-2 rounded-lg hover:bg-[#F4E8D5] transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#6F4E37]/60">→</span>
              </a>
            ))}

            <div className="pt-3 border-t border-[#F4E8D5] flex flex-col gap-2">
              <a
                href={`tel:${BRAND_INFO.phoneClean}`}
                id="mobile-call-cta"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#6F4E37] text-white font-bold text-sm shadow-md"
              >
                <Phone className="w-4 h-4 text-[#C9A227]" />
                Call {BRAND_INFO.phone}
              </a>
              
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                id="mobile-directions-cta"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4E8D5] text-[#4B2E2B] font-semibold text-xs border border-[#C4A482]/40"
              >
                <MapPin className="w-4 h-4 text-[#6F4E37]" />
                Get Directions to Alwal
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
