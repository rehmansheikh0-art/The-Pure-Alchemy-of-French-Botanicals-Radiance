import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Product, Currency } from '../types';
import { ProductCard } from './ProductCard';

interface FeaturedProductsProps {
  products: Product[];
  currency: Currency;
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAll: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onViewAll
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'bestsellers' | 'awards'>('all');

  const filteredProducts = products.filter((product) => {
    if (activeFilter === 'bestsellers') return product.badge === 'Bestseller';
    if (activeFilter === 'awards') return product.badge === 'Award Winner';
    return product.isFeatured || product.badge;
  });

  return (
    <section id="featured" className="py-16 sm:py-24 bg-[#FDFBF7] border-y border-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Atelier Icons & Masterpieces</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D2926]">
              Featured Botanical Formulations
            </h2>
            <p className="text-sm text-[#6B6259] mt-2 max-w-xl">
              Hand-selected elixirs and crèmes formulated with exceptional concentrations of cold-pressed botanicals and bio-mimetic peptides.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 p-1.5 bg-white rounded-2xl border border-[#EBE7DF] shadow-sm">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                activeFilter === 'all'
                  ? 'bg-[#2D2926] text-[#FDFBF7] shadow-sm'
                  : 'text-[#6B6259] hover:text-[#2D2926]'
              }`}
            >
              All Highlights
            </button>
            <button
              onClick={() => setActiveFilter('bestsellers')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                activeFilter === 'bestsellers'
                  ? 'bg-[#2D2926] text-[#FDFBF7] shadow-sm'
                  : 'text-[#6B6259] hover:text-[#2D2926]'
              }`}
            >
              Bestsellers
            </button>
            <button
              onClick={() => setActiveFilter('awards')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                activeFilter === 'awards'
                  ? 'bg-[#2D2926] text-[#FDFBF7] shadow-sm'
                  : 'text-[#6B6259] hover:text-[#2D2926]'
              }`}
            >
              Award Winners
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currency={currency}
              isWishlisted={wishlistIds.has(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-12 text-center">
          <a
            href="#shop"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-[#2D2926] text-xs font-semibold uppercase tracking-[0.2em] text-[#2D2926] hover:bg-[#2D2926] hover:text-[#FDFBF7] transition-all duration-300 shadow-sm"
          >
            <span>Explore Complete Shop Catalog</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </a>
        </div>

      </div>
    </section>
  );
};
