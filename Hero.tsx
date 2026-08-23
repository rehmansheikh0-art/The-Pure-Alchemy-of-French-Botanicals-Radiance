import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Droplets, Leaf, Award } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface HeroProps {
  heroProduct: Product;
  currency: Currency;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  heroProduct,
  currency,
  onAddToCart,
  onQuickView,
  onOpenQuiz
}) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 sm:py-20 lg:py-24 bg-[#FDFBF7]">
      {/* Subtle organic ambient gradients with gold luminous glows */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Editorial CTA */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Super-title badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em] shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Haute Botanique • Handcrafted in Grasse, France</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#2D2926] tracking-tight leading-[1.12]">
                The Pure Alchemy of <br />
                <span className="italic font-normal font-serif text-[#D4AF37]">
                  French Botanicals & Radiance
                </span>
              </h1>
              <p className="font-serif italic text-base sm:text-lg text-[#8C7D70] mt-2">
                "Haute formulation naturelle pour une peau éclatante et intemporelle."
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-[#6B6259] leading-relaxed max-w-xl"
            >
              Immerse your skin in bio-fermented Alpine Edelweiss, cold-pressed May Rose nectar, and rare white truffle enzymes. Meticulously formulated in our French ateliers to awaken cellular luminosity, fortify barrier health, and restore youthful elasticity.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <a
                href="#shop"
                id="hero-shop-cta"
                className="px-8 py-4 bg-[#2D2926] hover:bg-black text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.2em] text-center transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group cursor-pointer border border-[#D4AF37]/30"
              >
                <span>Explore The Collection</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenQuiz}
                id="hero-quiz-cta"
                className="px-8 py-4 bg-white/80 hover:bg-[#2D2926] text-[#2D2926] hover:text-[#FDFBF7] border border-[#2D2926] rounded-xl text-xs font-semibold uppercase tracking-[0.2em] text-center transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Find Your LUMÉRA Ritual</span>
              </button>
            </motion.div>

            {/* Four Signature Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#EBE7DF]"
            >
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[11px] font-medium text-[#2D2926]">100% Organic Actives</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[11px] font-medium text-[#2D2926]">Clinically Proven</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[11px] font-medium text-[#2D2926]">72h Deep Hydration</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[11px] font-medium text-[#2D2926]">French Beauty Award</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Hero Visual & Interactive Showcase Card */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Product Visual Frame */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/20 bg-white/50">
                <img
                  src={heroProduct.image}
                  alt="LUMÉRA Signature Botanical Elixir"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating badge */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#2D2926]/90 text-[#FDFBF7] text-xs font-semibold tracking-widest uppercase backdrop-blur-md border border-[#D4AF37]/40 shadow-md">
                    ★ Iconic Signature
                  </span>
                </div>

                {/* Floating Bottom Card */}
                <div className="absolute inset-x-4 bottom-4 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
                        {heroProduct.category} • {heroProduct.volume}
                      </span>
                      <h4 className="font-serif text-base font-semibold text-[#2D2926]">
                        {heroProduct.name}
                      </h4>
                      <p className="text-xs text-[#6B6259] line-clamp-1 mt-0.5">
                        Alpine Edelweiss Stem Cells & Multi-Hyaluronic Matrix
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-serif text-lg font-bold text-[#2D2926]">
                        {formatPrice(heroProduct.price, currency)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#EBE7DF]">
                    <button
                      onClick={() => onQuickView(heroProduct)}
                      className="flex-1 py-2 px-3 bg-[#FDFBF7] hover:bg-[#F2EDE4] text-[#2D2926] rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors border border-[#EBE7DF]"
                    >
                      Quick View
                    </button>
                    <button
                      id="hero-instant-add-btn"
                      onClick={() => onAddToCart(heroProduct)}
                      className="flex-1 py-2 px-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Accent Pill */}
              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 p-3 bg-[#2D2926] text-[#FDFBF7] rounded-2xl shadow-xl border border-[#D4AF37]/30 z-20">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-serif italic text-[#FDFBF7]">
                  Awarded Best Botanical Serum 2026
                </span>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
