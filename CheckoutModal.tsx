import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, ShieldCheck, CreditCard, Lock, Sparkles, Truck, Package, Heart } from 'lucide-react';
import { CartItem, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: Currency;
  discountPercent: number;
  promoCode: string;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currency,
  discountPercent,
  promoCode,
  onOrderComplete
}) => {
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [formData, setFormData] = useState({
    firstName: 'Eleanor',
    lastName: 'Vance',
    email: 'eleanor.vance@luxury.com',
    phone: '+1 (555) 234-8901',
    address: '740 Park Avenue, Apt 11B',
    city: 'New York',
    state: 'NY',
    postalCode: '10021',
    country: 'United States',
    giftBox: true,
    giftMessage: 'With deep affection and timeless radiance.',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '08/29',
    cardCvc: '•••'
  });
  const [orderNumber, setOrderNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.calculatedPrice * item.quantity, 0);
  const discount = (subtotal * discountPercent) / 100;
  const shipping = subtotal >= 120 ? 0 : 15;
  const total = Math.max(0, subtotal - discount + shipping);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      const randomOrder = `LUM-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNumber(randomOrder);
      setIsProcessing(false);
      setStep('confirmation');
      onOrderComplete();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#2D2926]/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-3xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#EBE7DF] overflow-hidden my-8"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#EBE7DF] bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xl tracking-wider uppercase font-semibold text-[#2D2926]">
              LUMÉRA
            </span>
            <span className="text-xs text-[#D4AF37] tracking-[0.2em] uppercase font-medium">
              • Concierge Checkout
            </span>
          </div>
          {step !== 'confirmation' && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6259] hover:text-[#2D2926] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Content based on step */}
        <div className="p-6 sm:p-8">
          {step === 'details' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl font-medium text-[#2D2926]">
                  Delivery & Presentation
                </h3>
                <span className="text-xs font-mono text-[#8C7D70]">Step 1 of 2</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#EBE7DF] rounded-xl text-sm text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#EBE7DF] rounded-xl text-sm text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    Email for Shipment Dispatch & Tracking
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#EBE7DF] rounded-xl text-sm text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    Shipping Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#EBE7DF] rounded-xl text-sm text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#EBE7DF] rounded-xl text-sm text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    Postal / Zip Code
                  </label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#EBE7DF] rounded-xl text-sm text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Gift Presentation Packaging Option */}
              <div className="p-4 bg-white rounded-2xl border border-[#D4AF37]/40 mb-6 shadow-sm">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.giftBox}
                    onChange={(e) => setFormData({ ...formData, giftBox: e.target.checked })}
                    className="w-4 h-4 text-[#D4AF37] rounded border-[#EBE7DF] focus:ring-0 cursor-pointer"
                  />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#2D2926] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Complimentary LUMÉRA Signature Gift Box & Wax Seal
                    </span>
                    <p className="text-[11px] text-[#6B6259]">
                      Hand-wrapped in French embossed linen paper with custom calligraphy card.
                    </p>
                  </div>
                </label>

                {formData.giftBox && (
                  <div className="mt-3 pt-3 border-t border-[#EBE7DF]">
                    <input
                      type="text"
                      placeholder="Personalized handwritten message..."
                      value={formData.giftMessage}
                      onChange={(e) => setFormData({ ...formData, giftMessage: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-[#FAF7F2] border border-[#EBE7DF] rounded-xl text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl border border-[#EBE7DF] text-xs font-semibold uppercase tracking-wider text-[#6B6259] hover:bg-[#FAF7F2] cursor-pointer"
                >
                  Return to Bag
                </button>
                <button
                  type="button"
                  onClick={() => setStep('payment')}
                  className="px-6 py-2.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] transition-all cursor-pointer shadow-md"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl font-medium text-[#2D2926]">
                  Payment Method
                </h3>
                <span className="text-xs font-mono text-[#8C7D70]">Step 2 of 2</span>
              </div>

              {/* Order Summary Pill */}
              <div className="p-4 bg-white rounded-2xl border border-[#EBE7DF] mb-6 space-y-2 text-xs shadow-sm">
                <div className="flex justify-between text-[#6B6259]">
                  <span>Items Subtotal ({cartItems.length} items)</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-[#D4AF37]">
                    <span>Privilege Discount ({promoCode})</span>
                    <span>-{formatPrice(discount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6B6259]">
                  <span>Insured Climate-Neutral Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping, currency)}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#2D2926] pt-2 border-t border-[#EBE7DF]">
                  <span>Grand Total</span>
                  <span>{formatPrice(total, currency)}</span>
                </div>
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div className="p-4 bg-white border border-[#D4AF37] rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#2D2926]">
                        Encrypted Credit Card
                      </span>
                    </div>
                    <span className="text-[10px] text-[#8C7D70] flex items-center gap-1">
                      <Lock className="w-3 h-3 text-[#D4AF37]" /> 256-Bit SSL
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-medium text-[#6B6259] mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        defaultValue="4242 •••• •••• 4242"
                        className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#EBE7DF] rounded-xl text-xs font-mono text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-[#6B6259] mb-1">
                          Expiration (MM/YY)
                        </label>
                        <input
                          type="text"
                          defaultValue="08/29"
                          className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#EBE7DF] rounded-xl text-xs font-mono text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#6B6259] mb-1">
                          Security CVC
                        </label>
                        <input
                          type="text"
                          defaultValue="892"
                          className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#EBE7DF] rounded-xl text-xs font-mono text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="text-xs font-medium uppercase tracking-wider text-[#8C7D70] hover:text-[#2D2926] cursor-pointer"
                  >
                    ← Back to Shipping
                  </button>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-8 py-3.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 shadow-xl disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#FDFBF7] border-t-transparent rounded-full animate-spin" />
                        <span>Authorizing Concierge...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Authorize Payment • {formatPrice(total, currency)}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 'confirmation' && (
            <div className="text-center py-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="w-16 h-16 bg-[#FAF7F2] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]/40 shadow-md"
              >
                <CheckCircle className="w-8 h-8" />
              </motion.div>

              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1">
                Merci Beaucoup
              </p>
              <h3 className="font-serif text-3xl font-medium text-[#2D2926] mb-2">
                Your Order is Confirmed
              </h3>
              <p className="text-xs text-[#6B6259] max-w-md mx-auto mb-6 leading-relaxed">
                Order reference <strong className="font-mono text-[#2D2926]">{orderNumber}</strong> has been received by our Parisian atelier. A confirmation receipt and tracking dispatch link have been sent to <span className="text-[#2D2926] font-medium">{formData.email}</span>.
              </p>

              <div className="bg-white border border-[#EBE7DF] rounded-2xl p-4 max-w-md mx-auto text-left mb-6 space-y-2 text-xs shadow-sm">
                <div className="flex items-center gap-2 text-[#D4AF37] font-semibold uppercase tracking-wider text-[11px] mb-2">
                  <Package className="w-4 h-4" />
                  <span>Atelier Dispatch Summary</span>
                </div>
                <p className="text-[#6B6259]">
                  <strong>Recipient:</strong> {formData.firstName} {formData.lastName}
                </p>
                <p className="text-[#6B6259]">
                  <strong>Destination:</strong> {formData.address}, {formData.city}, {formData.postalCode}
                </p>
                <p className="text-[#6B6259]">
                  <strong>Packaging:</strong> {formData.giftBox ? 'Complimentary Signature Box with Calligraphy Note' : 'Standard Eco-Chic Miron Packaging'}
                </p>
                <p className="text-[#6B6259]">
                  <strong>Estimated Delivery:</strong> 2–3 Business Days via Express Courier
                </p>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] transition-all shadow-md cursor-pointer"
              >
                Continue Exploring LUMÉRA
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
