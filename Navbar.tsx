import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  Globe
} from 'lucide-react';
import { Currency } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSearchChange: (query: string) => void;
  onOpenQuiz: () => void;
  activeSection: string;
}

const ANNOUNCEMENTS = [
  'Complimentary 3-Piece Deluxe Sample Trio with orders $150+',
  'Climate-Neutral Express Worldwide Shipping on all orders',
  'Crafted in Grasse, France — 100% Certified Organic Actives'
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  currency,
  onCurrencyChange,
  onOpenCart,
  onOpenWishlist,
  onSearchChange,
  onOpenQuiz,
  activeSection
}) => {
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Featured', href: '#featured' },
    { name: 'Shop', href: '#shop' },
    { name: 'About', href: '#about' },
    { name: 'Why Luméra', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchValue);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Announcement Bar */}
      <div className="bg-[#2D2926] text-[#FDFBF7] py-2 px-4 text-center text-[11px] font-medium tracking-widest uppercase border-b border-[#D4AF37]/20 flex items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={announcementIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{ANNOUNCEMENTS[announcementIndex]}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FDFBF7]/90 backdrop-blur-md shadow-md py-3 border-b border-[#D4AF37]/15'
            : 'bg-[#FDFBF7] py-4 sm:py-5 border-b border-[#EBE7DF]/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Mobile Menu Toggle & Brand Navigation */}
          <div className="flex items-center gap-6">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-[#2D2926] hover:text-[#D4AF37] p-1.5 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Desktop Navigation Links */}
            <ul className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.2em] text-[#6B6259]">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`transition-colors duration-200 hover:text-[#2D2926] relative py-1 ${
                      activeSection === link.name.toLowerCase() ? 'text-[#2D2926] font-semibold' : ''
                    }`}
                  >
                    {link.name}
                    {activeSection === link.name.toLowerCase() && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#D4AF37]" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Center: Brand Monogram & Name */}
          <a
            href="#hero"
            className="flex flex-col items-center group transition-transform duration-300 hover:scale-[1.02]"
          >
            <span className="font-serif text-2xl sm:text-3xl lg:text-3xl tracking-[0.28em] font-medium text-[#2D2926] uppercase">
              LUMÉRA
            </span>
            <span className="text-[9px] tracking-[0.38em] uppercase text-[#D4AF37] font-medium -mt-0.5">
              Haute Botanique Paris
            </span>
          </a>

          {/* Right: Secondary Links, Currency, Search, Wishlist, Cart */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Desktop Remaining Links */}
            <ul className="hidden xl:flex items-center gap-6 text-xs font-medium uppercase tracking-[0.2em] text-[#6B6259]">
              {navLinks.slice(4).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-[#2D2926]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Skin Quiz CTA Button */}
            <button
              onClick={onOpenQuiz}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-[#D4AF37]/10 text-[#2D2926] hover:bg-[#2D2926] hover:text-[#FDFBF7] transition-all border border-[#D4AF37]/40 shadow-sm"
            >
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>Skin Quiz</span>
            </button>

            {/* Currency Selector */}
            <div className="relative hidden sm:flex items-center text-xs font-medium text-[#6B6259]">
              <Globe className="w-3.5 h-3.5 mr-1 text-[#D4AF37]" />
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                className="bg-transparent text-xs font-mono uppercase text-[#2D2926] cursor-pointer focus:outline-none pr-1"
                aria-label="Select Currency"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="JPY">JPY (¥)</option>
              </select>
            </div>

            {/* Search Trigger */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <input
                    type="text"
                    placeholder="Search botanical elixirs..."
                    value={searchValue}
                    onChange={(e) => {
                      setSearchValue(e.target.value);
                      onSearchChange(e.target.value);
                    }}
                    autoFocus
                    className="w-36 sm:w-48 px-3 py-1.5 text-xs bg-white border border-[#D4AF37] rounded-full text-[#2D2926] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchValue('');
                      onSearchChange('');
                    }}
                    className="ml-1 text-[#6B6259] hover:text-[#2D2926] p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  id="search-open-btn"
                  onClick={() => setSearchOpen(true)}
                  className="text-[#2D2926] hover:text-[#D4AF37] p-1.5 transition-colors"
                  aria-label="Search products"
                >
                  <Search className="w-5 h-5 stroke-[1.5]" />
                </button>
              )}
            </div>

            {/* Wishlist Icon */}
            <button
              id="nav-wishlist-btn"
              onClick={onOpenWishlist}
              className="relative text-[#2D2926] hover:text-[#D4AF37] p-1.5 transition-colors"
              aria-label="View Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D4AF37] text-[#2D2926] text-[10px] font-bold flex items-center justify-center animate-pulse shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Bag Icon */}
            <button
              id="nav-cart-btn"
              onClick={onOpenCart}
              className="relative text-[#2D2926] hover:text-[#D4AF37] p-1.5 transition-colors"
              aria-label="View Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2D2926] text-[#FDFBF7] text-[10px] font-bold flex items-center justify-center border border-[#D4AF37]/60 shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#2D2926]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-[#FDFBF7] shadow-2xl flex flex-col justify-between p-6 border-r border-[#EBE7DF]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#EBE7DF]">
                  <div>
                    <span className="font-serif text-2xl tracking-[0.25em] font-semibold uppercase text-[#2D2926]">
                      LUMÉRA
                    </span>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]">
                      Haute Botanique Paris
                    </p>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-[#6B6259] hover:text-[#2D2926]"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="py-6 space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-2 text-sm font-semibold uppercase tracking-widest text-[#2D2926] hover:text-[#D4AF37] border-b border-[#EBE7DF]/50"
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                    </a>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenQuiz();
                    }}
                    className="w-full py-3 bg-[#D4AF37]/10 text-[#2D2926] rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border border-[#D4AF37]/40"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>Take Skin Diagnostic Quiz</span>
                  </button>
                </div>
              </div>

              {/* Mobile Footer Area */}
              <div className="pt-6 border-t border-[#EBE7DF] space-y-4">
                <div className="flex items-center justify-between text-xs text-[#6B6259]">
                  <span>Currency Selection:</span>
                  <select
                    value={currency}
                    onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                    className="bg-transparent text-xs font-mono uppercase text-[#2D2926] border border-[#EBE7DF] rounded-lg px-2 py-1"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="JPY">JPY (¥)</option>
                  </select>
                </div>
                <p className="text-[10px] text-[#8C7D70] text-center">
                  © 2026 LUMÉRA Paris. All Rights Reserved.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
