import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Sparkles, Tag, Gift, ShieldCheck } from 'lucide-react';
import { CartItem, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: Currency;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onOpenCheckout: (discountPercent: number, promoCode: string) => void;
  onExploreShop: () => void;
}

const FREE_SHIPPING_THRESHOLD = 120;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
  onExploreShop
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [selectedSample, setSelectedSample] = useState<string>('L’Élixir Céleste 5ml Deluxe Vial');

  const subtotal = cartItems.reduce((acc, item) => acc + item.calculatedPrice * item.quantity, 0);
  const discountAmount = appliedPromo ? (subtotal * appliedPromo.percent) / 100 : 0;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingAmount = cartItems.length === 0 || isFreeShipping ? 0 : 15;
  const total = Math.max(0, subtotal - discountAmount + shippingAmount);
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (code === 'LUMERA15' || code === 'WELCOME15') {
      setAppliedPromo({ code, percent: 15 });
      setPromoInput('');
    } else if (code === 'GLOW20' || code === 'VIP20') {
      setAppliedPromo({ code, percent: 20 });
      setPromoInput('');
    } else if (code === '') {
      setPromoError('Please enter a voucher code');
    } else {
      setPromoError('Invalid code. Try "LUMERA15" for 15% off');
    }
  };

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
              id="cart-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col border-l border-[#EBE7DF]"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#EBE7DF] bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                    <h2 className="font-serif text-xl font-medium text-[#2D2926]">
                      Your Shopping Bag
                    </h2>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#EBE7DF] text-[#2D2926] font-semibold">
                      {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  </div>
                  <button
                    id="close-cart-btn"
                    onClick={onClose}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6259] hover:text-[#2D2926] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    aria-label="Close cart"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Free Shipping Progress Bar */}
                <div className="mt-4 p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EBE7DF]">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-[#2D2926] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {isFreeShipping ? (
                        <span className="text-[#D4AF37] font-semibold">Unlocked: Complimentary Express Luxury Delivery!</span>
                      ) : (
                        <span>
                          Add <strong className="text-[#2D2926]">{formatPrice(amountNeededForFreeShipping, currency)}</strong> for Free Express Delivery
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B6259]">{Math.round(shippingProgress)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EBE7DF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#EBE7DF] flex items-center justify-center text-[#8C7D70] mb-4 shadow-sm">
                      <ShoppingBag className="w-8 h-8 stroke-1 text-[#D4AF37]" />
                    </div>
                    <h3 className="font-serif text-xl text-[#2D2926] mb-2">Your Bag is Empty</h3>
                    <p className="text-xs text-[#6B6259] max-w-xs mb-6 leading-relaxed">
                      Immerse yourself in our collection of handcrafted botanical formulas and begin your radiance ritual.
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        onExploreShop();
                      }}
                      className="px-6 py-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] transition-all shadow-md cursor-pointer"
                    >
                      Explore The Collection
                    </button>
                  </div>
                ) : (
                  <>
                    {cartItems.map((item) => (
                      <div
                        key={`${item.product.id}-${item.selectedSize}`}
                        id={`cart-item-${item.product.id}`}
                        className="flex gap-4 p-3.5 bg-white border border-[#EBE7DF] rounded-2xl relative group shadow-sm"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-24 object-cover rounded-xl bg-[#FAF7F2] shrink-0 border border-[#EBE7DF]"
                        />

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-serif text-sm font-medium text-[#2D2926] line-clamp-1">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                                className="text-[#8C7D70] hover:text-red-600 transition-colors p-1 cursor-pointer"
                                aria-label="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-[11px] text-[#8C7D70] tracking-wider uppercase">
                              Volume: {item.selectedSize}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#EBE7DF]">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-[#EBE7DF] rounded-lg bg-[#FDFBF7]">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                                className="w-7 h-7 flex items-center justify-center text-[#2D2926] hover:bg-white rounded-l-lg transition-colors cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-[#2D2926]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                                className="w-7 h-7 flex items-center justify-center text-[#2D2926] hover:bg-white rounded-r-lg transition-colors cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-serif font-semibold text-sm text-[#2D2926]">
                              {formatPrice(item.calculatedPrice * item.quantity, currency)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Complimentary Deluxe Sample Selector */}
                    <div className="p-4 bg-white rounded-2xl border border-[#D4AF37]/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Gift className="w-4 h-4 text-[#D4AF37]" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#2D2926]">
                          Complimentary Deluxe Sample
                        </span>
                      </div>
                      <select
                        value={selectedSample}
                        onChange={(e) => setSelectedSample(e.target.value)}
                        className="w-full text-xs p-2 rounded-xl bg-[#FDFBF7] border border-[#EBE7DF] text-[#2D2926] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                      >
                        <option value="L’Élixir Céleste 5ml Deluxe Vial">L’Élixir Céleste Multi-Active (5ml Deluxe Vial)</option>
                        <option value="Crème de Soie 7ml Whipped Pot">Crème de Soie Radiance Cream (7ml Luxury Pot)</option>
                        <option value="Huile Divine 4ml Nocturnal Dropper">Huile Divine Youth Recovery Oil (4ml Dropper)</option>
                        <option value="Nectar de Rose 15ml Cleansing Travel Tube">Nectar de Rose Melting Cleanser (15ml)</option>
                      </select>
                    </div>

                    {/* Promo Code Box */}
                    <div className="pt-2">
                      {appliedPromo ? (
                        <div className="flex items-center justify-between p-3 bg-white border border-[#D4AF37]/40 rounded-xl text-xs text-[#2D2926] shadow-sm">
                          <div className="flex items-center gap-1.5">
                            <Tag className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>
                              Code <strong>{appliedPromo.code}</strong> applied ({appliedPromo.percent}% OFF)
                            </span>
                          </div>
                          <button
                            onClick={() => setAppliedPromo(null)}
                            className="text-xs text-[#8C7D70] hover:text-[#2D2926] underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleApplyPromo} className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Promo code (e.g. LUMERA15)"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            className="flex-1 px-3.5 py-2 text-xs bg-white border border-[#EBE7DF] rounded-xl text-[#2D2926] placeholder:text-[#8C7D70] focus:outline-none focus:border-[#D4AF37]"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            Apply
                          </button>
                        </form>
                      )}
                      {promoError && (
                        <p className="text-[11px] text-red-600 mt-1 pl-1">{promoError}</p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Drawer Footer / Summary & Checkout */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-white border-t border-[#EBE7DF] space-y-3">
                  <div className="space-y-1.5 text-xs text-[#6B6259]">
                    <div className="flex justify-between">
                      <span>Bag Subtotal</span>
                      <span className="text-[#2D2926] font-medium">{formatPrice(subtotal, currency)}</span>
                    </div>

                    {appliedPromo && (
                      <div className="flex justify-between text-[#D4AF37]">
                        <span>Luxury Privilege ({appliedPromo.percent}%)</span>
                        <span>-{formatPrice(discountAmount, currency)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Express French Courier</span>
                      <span>
                        {isFreeShipping ? (
                          <span className="text-[#D4AF37] font-semibold uppercase tracking-wider text-[11px]">
                            Complimentary
                          </span>
                        ) : (
                          formatPrice(shippingAmount, currency)
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm font-semibold text-[#2D2926] pt-2 border-t border-[#EBE7DF]">
                      <span className="font-serif text-base">Estimated Total</span>
                      <span className="font-serif text-base font-bold text-[#2D2926]">
                        {formatPrice(total, currency)}
                      </span>
                    </div>
                  </div>

                  <button
                    id="checkout-btn"
                    onClick={() => {
                      onClose();
                      onOpenCheckout(appliedPromo ? appliedPromo.percent : 0, appliedPromo ? appliedPromo.code : '');
                    }}
                    className="w-full py-3.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    <span>Proceed to Concierge Checkout</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>

                  <div className="flex items-center justify-center gap-4 text-[10px] text-[#8C7D70] uppercase tracking-wider pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> 256-Bit Encrypted
                    </span>
                    <span>•</span>
                    <span>Hand-Packaged in Paris</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
