import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight, Share2 } from 'lucide-react';
import { WishlistItem, Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: WishlistItem[];
  currency: Currency;
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onMoveAllToCart: () => void;
  onShareWishlist: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  currency,
  onRemoveFromWishlist,
  onAddToCart,
  onMoveAllToCart,
  onShareWishlist
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2D2926]/70 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              id="wishlist-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col border-l border-[#EBE7DF]"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#EBE7DF] bg-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                  <h2 className="font-serif text-xl font-medium text-[#2D2926]">
                    Saved Rituals
                  </h2>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#EBE7DF] text-[#2D2926] font-semibold">
                    {wishlistItems.length}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {wishlistItems.length > 0 && (
                    <button
                      onClick={onShareWishlist}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6259] hover:text-[#2D2926] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                      title="Share Wishlist"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6259] hover:text-[#2D2926] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    aria-label="Close wishlist"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {wishlistItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#EBE7DF] flex items-center justify-center text-[#8C7D70] mb-4 shadow-sm">
                      <Heart className="w-8 h-8 stroke-1 text-[#D4AF37]" />
                    </div>
                    <h3 className="font-serif text-xl text-[#2D2926] mb-2">No Saved Products</h3>
                    <p className="text-xs text-[#6B6259] max-w-xs mb-6 leading-relaxed">
                      Tap the heart icon on any LUMÉRA creation to save it to your bespoke skincare wishlist.
                    </p>
                    <button
                      onClick={onClose}
                      className="px-6 py-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] transition-all shadow-md cursor-pointer"
                    >
                      Explore The Boutique
                    </button>
                  </div>
                ) : (
                  wishlistItems.map(({ product }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 p-4 bg-white border border-[#EBE7DF] rounded-2xl relative shadow-sm"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-24 object-cover rounded-xl bg-[#FAF7F2] shrink-0 border border-[#EBE7DF]"
                      />

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#D4AF37]">
                              {product.category}
                            </span>
                            <button
                              onClick={() => onRemoveFromWishlist(product.id)}
                              className="text-[#8C7D70] hover:text-red-600 transition-colors p-1 cursor-pointer"
                              aria-label="Remove from wishlist"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h4 className="font-serif text-sm font-medium text-[#2D2926] line-clamp-1">
                            {product.name}
                          </h4>
                          <p className="text-xs font-serif font-semibold text-[#2D2926] mt-1">
                            {formatPrice(product.price, currency)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#EBE7DF]">
                          <button
                            onClick={() => {
                              onAddToCart(product);
                            }}
                            className="flex-1 py-2 px-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-lg text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>Add to Bag</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {wishlistItems.length > 0 && (
                <div className="p-6 bg-white border-t border-[#EBE7DF] space-y-3">
                  <button
                    onClick={() => {
                      onMoveAllToCart();
                      onClose();
                    }}
                    className="w-full py-3.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer"
                  >
                    <span>Move All to Shopping Bag</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
