import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Star, Check, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface ProductQuickViewModalProps {
  product: Product | null;
  currency: Currency;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size: string, calculatedPrice: number) => void;
  onToggleWishlist: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  currency,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1); // default to middle or standard
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'application' | 'clinical'>('benefits');

  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setSelectedSizeIndex(product.sizes.length > 1 ? 1 : 0);
      setQuantity(1);
      setActiveTab('benefits');
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const currentSize = product.sizes[selectedSizeIndex] || { label: 'Standard', volume: product.volume, priceMultiplier: 1.0 };
  const currentPrice = Math.round(product.price * currentSize.priceMultiplier);
  const currentOriginalPrice = product.originalPrice ? Math.round(product.originalPrice * currentSize.priceMultiplier) : undefined;
  const images = product.galleryImages && product.galleryImages.length > 0 ? product.galleryImages : [product.image];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#2D2926]/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          id="product-quick-view-modal"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#EBE7DF] overflow-hidden z-10 max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            id="close-quickview-btn"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-[#2D2926] text-[#2D2926] hover:text-[#FDFBF7] flex items-center justify-center backdrop-blur-md transition-all duration-200 border border-[#EBE7DF] shadow-md cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="overflow-y-auto flex-1 p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              
              {/* Left Column: Image Gallery */}
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EBE7DF] shadow-inner">
                  <img
                    src={images[selectedImageIndex] || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-[0.15em] uppercase rounded-full bg-[#2D2926] text-[#FDFBF7] border border-[#D4AF37]/40 shadow-sm">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          selectedImageIndex === idx
                            ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30 scale-105 shadow-md'
                            : 'border-[#EBE7DF] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Reassurances */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#EBE7DF] text-center">
                  <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white border border-[#EBE7DF] shadow-sm">
                    <Truck className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2D2926]">Free Shipping</span>
                    <span className="text-[9px] text-[#6B6259]">Orders over $120</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white border border-[#EBE7DF] shadow-sm">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2D2926]">French Alchemy</span>
                    <span className="text-[9px] text-[#6B6259]">100% Certified Actives</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white border border-[#EBE7DF] shadow-sm">
                    <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2D2926]">30-Day Guarantee</span>
                    <span className="text-[9px] text-[#6B6259]">Complimentary Returns</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Product Info & Actions */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      {product.category} • {product.ritualStep}
                    </span>
                    <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#EBE7DF] shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                      <span className="text-xs font-bold text-[#2D2926]">{product.rating}</span>
                      <span className="text-[11px] text-[#6B6259]">({product.reviewCount} reviews)</span>
                    </div>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2926] mb-1">
                    {product.name}
                  </h2>
                  <p className="text-xs font-serif italic text-[#8C7D70] mb-4">
                    {product.frenchTitle}
                  </p>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-3 mb-5">
                    <span className="text-2xl sm:text-3xl font-serif font-semibold text-[#2D2926]">
                      {formatPrice(currentPrice, currency)}
                    </span>
                    {currentOriginalPrice && (
                      <span className="text-base text-[#8C7D70] line-through font-serif">
                        {formatPrice(currentOriginalPrice, currency)}
                      </span>
                    )}
                    <span className="text-xs text-[#8C7D70] tracking-wider uppercase">
                      ({currentSize.volume})
                    </span>
                  </div>

                  <p className="text-sm text-[#6B6259] leading-relaxed mb-6">
                    {product.fullDescription}
                  </p>

                  {/* Size Selector */}
                  {product.sizes.length > 0 && (
                    <div className="mb-6">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-2.5">
                        Select Flacon Volume / Refill
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {product.sizes.map((s, idx) => (
                          <button
                            key={idx}
                            id={`size-btn-${idx}`}
                            onClick={() => setSelectedSizeIndex(idx)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selectedSizeIndex === idx
                                ? 'border-[#2D2926] bg-[#2D2926] text-[#FDFBF7] shadow-sm'
                                : 'border-[#EBE7DF] bg-white text-[#2D2926] hover:border-[#D4AF37]'
                            }`}
                          >
                            <p className="text-xs font-semibold">{s.label}</p>
                            <p className={`text-[11px] ${selectedSizeIndex === idx ? 'text-[#D4AF37]' : 'text-[#8C7D70]'}`}>
                              {s.volume} — {formatPrice(Math.round(product.price * s.priceMultiplier), currency)}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quantity & CTA */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center border border-[#EBE7DF] rounded-xl bg-white overflow-hidden shadow-sm">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-10 h-11 flex items-center justify-center text-[#2D2926] hover:bg-[#FAF7F2] transition-colors text-lg cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-sm font-semibold text-[#2D2926]">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-10 h-11 flex items-center justify-center text-[#2D2926] hover:bg-[#FAF7F2] transition-colors text-lg cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      id="quickview-add-to-cart-btn"
                      onClick={() => {
                        onAddToCart(product, quantity, currentSize.volume, currentPrice);
                        onClose();
                      }}
                      className="flex-1 h-11 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                      <span>Add to Shopping Bag • {formatPrice(currentPrice * quantity, currency)}</span>
                    </button>

                    <button
                      onClick={() => onToggleWishlist(product)}
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                        isWishlisted
                          ? 'bg-[#2D2926] border-[#2D2926] text-[#D4AF37]'
                          : 'border-[#EBE7DF] bg-white text-[#6B6259] hover:text-[#2D2926] hover:border-[#2D2926] shadow-sm'
                      }`}
                      aria-label="Toggle wishlist"
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#D4AF37]' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Tabs Section */}
                <div className="border-t border-[#EBE7DF] pt-4">
                  <div className="flex border-b border-[#EBE7DF] gap-4 mb-4 overflow-x-auto text-xs font-medium uppercase tracking-wider">
                    <button
                      onClick={() => setActiveTab('benefits')}
                      className={`pb-2 transition-all border-b-2 whitespace-nowrap cursor-pointer ${
                        activeTab === 'benefits'
                          ? 'border-[#D4AF37] text-[#D4AF37] font-semibold'
                          : 'border-transparent text-[#6B6259] hover:text-[#2D2926]'
                      }`}
                    >
                      Key Benefits
                    </button>
                    <button
                      onClick={() => setActiveTab('ingredients')}
                      className={`pb-2 transition-all border-b-2 whitespace-nowrap cursor-pointer ${
                        activeTab === 'ingredients'
                          ? 'border-[#D4AF37] text-[#D4AF37] font-semibold'
                          : 'border-transparent text-[#6B6259] hover:text-[#2D2926]'
                      }`}
                    >
                      Botanical Actives
                    </button>
                    <button
                      onClick={() => setActiveTab('application')}
                      className={`pb-2 transition-all border-b-2 whitespace-nowrap cursor-pointer ${
                        activeTab === 'application'
                          ? 'border-[#D4AF37] text-[#D4AF37] font-semibold'
                          : 'border-transparent text-[#6B6259] hover:text-[#2D2926]'
                      }`}
                    >
                      How to Apply
                    </button>
                    <button
                      onClick={() => setActiveTab('clinical')}
                      className={`pb-2 transition-all border-b-2 whitespace-nowrap cursor-pointer ${
                        activeTab === 'clinical'
                          ? 'border-[#D4AF37] text-[#D4AF37] font-semibold'
                          : 'border-transparent text-[#6B6259] hover:text-[#2D2926]'
                      }`}
                    >
                      Clinical Results
                    </button>
                  </div>

                  {/* Tab Contents */}
                  <div className="text-xs leading-relaxed text-[#6B6259] min-h-[90px]">
                    {activeTab === 'benefits' && (
                      <ul className="space-y-2">
                        {product.keyBenefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === 'ingredients' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {product.ingredients.map((ing, i) => (
                            <div key={i} className="p-2.5 rounded-lg bg-white border border-[#EBE7DF] shadow-sm">
                              <p className="font-semibold text-[#2D2926]">{ing.name}</p>
                              <p className="text-[11px] text-[#D4AF37] italic">{ing.source}</p>
                              <p className="text-[11px] text-[#6B6259] mt-0.5">{ing.benefit}</p>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-[#8C7D70] font-mono leading-tight pt-2 border-t border-[#EBE7DF]">
                          <strong className="text-[#2D2926]">Full INCI:</strong> {product.fullIngredientsList}
                        </p>
                      </div>
                    )}

                    {activeTab === 'application' && (
                      <div className="p-3 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                        <p className="font-medium text-[#2D2926] mb-1">Parisian Atelier Method:</p>
                        <p>{product.howToUse}</p>
                        <p className="mt-2 text-[11px] text-[#D4AF37] italic">
                          Texture: {product.texture} • Suitable for: {product.skinType}
                        </p>
                      </div>
                    )}

                    {activeTab === 'clinical' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {product.clinicalResults.map((res, i) => (
                          <div key={i} className="p-3 bg-white border border-[#EBE7DF] rounded-xl text-center shadow-sm">
                            <p className="font-serif text-2xl font-bold text-[#D4AF37]">{res.metric}</p>
                            <p className="text-[11px] text-[#2D2926] mt-1">{res.description}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
