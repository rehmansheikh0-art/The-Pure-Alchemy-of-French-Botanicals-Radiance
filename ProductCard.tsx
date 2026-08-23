import React from 'react';
import { Eye, Heart, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart
}) => {
  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white/95 backdrop-blur-sm border border-[#EBE7DF] rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_45px_rgba(45,41,38,0.08)] hover:border-[#D4AF37]/60"
    >
      {/* Top badges & Wishlist button */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FDFBF7]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          loading="lazy"
        />
        <img
          src={product.hoverImage || product.image}
          alt={`${product.name} alternate view`}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3.5 left-3.5 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium tracking-wider uppercase rounded-full bg-[#2D2926]/90 text-[#FDFBF7] backdrop-blur-md border border-[#D4AF37]/30 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              {product.badge}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
            isWishlisted
              ? 'bg-[#2D2926] text-[#D4AF37] scale-110 shadow-md border border-[#D4AF37]/40'
              : 'bg-white/90 text-[#6B6259] hover:bg-[#2D2926] hover:text-[#D4AF37] hover:scale-105 shadow-sm border border-[#EBE7DF]'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 transition-transform duration-200 ${isWishlisted ? 'fill-[#D4AF37]' : ''}`} />
        </button>

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            id={`quick-view-btn-${product.id}`}
            onClick={() => onQuickView(product)}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-[#FDFBF7]/95 hover:bg-[#2D2926] text-[#2D2926] hover:text-[#FDFBF7] rounded-xl text-xs font-semibold tracking-wider uppercase backdrop-blur-md transition-all duration-300 shadow-md border border-[#EBE7DF]"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="flex flex-1 flex-col p-5 bg-white">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4AF37]">
            {product.category}
          </span>
          
          <div className="flex items-center gap-1 text-[#2D2926]">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span className="text-xs font-bold text-[#2D2926]">{product.rating}</span>
            <span className="text-[11px] text-[#6B6259]">({product.reviewCount})</span>
          </div>
        </div>

        <h3 className="font-serif text-lg font-medium text-[#2D2926] leading-snug group-hover:text-[#D4AF37] transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-xs italic font-serif text-[#6B6259] mb-2 truncate">
          {product.frenchTitle}
        </p>

        <p className="text-xs text-[#6B6259] line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.shortDescription}
        </p>

        {/* Price & Action Row */}
        <div className="flex items-center justify-between pt-3 border-t border-[#EBE7DF]">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#2D2926] tracking-tight">
              {formatPrice(product.price, currency)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8C7D70] line-through">
                {formatPrice(product.originalPrice, currency)}
              </span>
            )}
            <span className="text-[11px] text-[#8C7D70]">/ {product.volume}</span>
          </div>

          <button
            id={`add-to-cart-card-${product.id}`}
            onClick={() => onAddToCart(product)}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-medium tracking-wider uppercase transition-all duration-300 shadow-sm active:scale-95 cursor-pointer"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
