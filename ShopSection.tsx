import React, { useState, useMemo } from 'react';
import { Sparkles, SlidersHorizontal, Search, RotateCcw, Check } from 'lucide-react';
import { Product, ProductCategory, SkinType, Currency } from '../types';
import { ProductCard } from './ProductCard';

interface ShopSectionProps {
  products: Product[];
  currency: Currency;
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const CATEGORIES: ProductCategory[] = ['All', 'Face Care', 'Serums', 'Moisturizers', 'Cleansers'];
const SKIN_TYPES: (SkinType | 'All')[] = [
  'All',
  'All Skin Types',
  'Dry & Sensitive',
  'Combination to Oily',
  'Mature & Dull'
];

export const ShopSection: React.FC<ShopSectionProps> = ({
  products,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  searchQuery,
  onSearchChange
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType | 'All'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Skin Type Filter
    if (selectedSkinType !== 'All') {
      result = result.filter((p) => p.skinType === selectedSkinType || p.skinType === 'All Skin Types');
    }

    // Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.frenchTitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.ingredients.some((ing) => ing.name.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, selectedSkinType, searchQuery, sortBy]);

  const hasActiveFilters = selectedCategory !== 'All' || selectedSkinType !== 'All' || searchQuery !== '';

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedSkinType('All');
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <section id="shop" className="py-16 sm:py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Complete LUMÉRA Rituals</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D2926]">
            Haute Skincare Collection
          </h2>
          <p className="text-sm text-[#6B6259] mt-3">
            Explore our artisanal formulations categorized by targeted skin biology and ritual step.
          </p>
        </div>

        {/* Category Filter Pills Bar */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap border ${
                selectedCategory === cat
                  ? 'bg-[#2D2926] text-[#FDFBF7] border-[#2D2926] shadow-md scale-105'
                  : 'bg-white text-[#6B6259] border-[#EBE7DF] hover:border-[#D4AF37] hover:text-[#2D2926]'
              }`}
            >
              {cat === 'All' ? 'All Formulations' : cat}
            </button>
          ))}
        </div>

        {/* Controls Row (Search, Skin Type, Sort, Reset) */}
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-[#EBE7DF] mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-sm">
          
          {/* Search bar inside shop */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8C7D70] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ingredient, benefit, or product name..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-[#2D2926] placeholder:text-[#8C7D70] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Skin Type Filter */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#8C7D70] font-medium hidden sm:inline">Skin Type:</span>
              <select
                value={selectedSkinType}
                onChange={(e) => setSelectedSkinType(e.target.value as SkinType | 'All')}
                className="px-3 py-2 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs font-medium text-[#2D2926] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
              >
                {SKIN_TYPES.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All Skin Types' : st}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#8C7D70] font-medium hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs font-medium text-[#2D2926] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
              >
                <option value="featured">Featured & Curated</option>
                <option value="rating">Highest Customer Rating</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F2EDE4] text-[#2D2926] hover:bg-[#2D2926] hover:text-[#FDFBF7] text-xs font-medium transition-colors"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Count & Active Status */}
        <div className="flex items-center justify-between text-xs text-[#6B6259] mb-6">
          <span>
            Showing <strong className="text-[#2D2926]">{filteredAndSortedProducts.length}</strong> of {products.length} formulations
          </span>
          {searchQuery && (
            <span>
              Searching for: <em className="text-[#2D2926]">"{searchQuery}"</em>
            </span>
          )}
        </div>

        {/* Product Grid */}
        {filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#EBE7DF]">
            <p className="font-serif text-2xl text-[#2D2926] mb-2">No Formulations Found</p>
            <p className="text-xs text-[#6B6259] max-w-sm mx-auto mb-6">
              We could not find any products matching your specific filter criteria.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#2D2926] transition-colors"
            >
              Reset Filters & View All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredAndSortedProducts.map((product) => (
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
        )}

      </div>
    </section>
  );
};
