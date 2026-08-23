import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Check, ArrowRight, ShoppingBag, RotateCcw } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/currency';

interface SkinRoutineQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currency: Currency;
  onAddBundleToCart: (products: Product[]) => void;
}

export const SkinRoutineQuizModal: React.FC<SkinRoutineQuizModalProps> = ({
  isOpen,
  onClose,
  products,
  currency,
  onAddBundleToCart
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [skinType, setSkinType] = useState<string>('Dry & Sensitive');
  const [goal, setGoal] = useState<string>('Luminous Glass Glow & Firming');
  const [concern, setConcern] = useState<string>('Fine Lines & Dehydration');

  if (!isOpen) return null;

  // Curate 3 recommended products based on quiz answers
  const recommendedProducts: Product[] = [
    products.find((p) => p.id === 'lumera-purifying-cleanser') || products[2],
    products.find((p) => p.id === 'lumera-elixir-supreme') || products[0],
    products.find((p) => p.id === 'lumera-creme-de-soie') || products[1]
  ];

  const totalBundlePrice = recommendedProducts.reduce((sum, p) => sum + p.price, 0);
  const discountedBundlePrice = Math.round(totalBundlePrice * 0.85); // 15% bundle discount

  const handleCompleteQuiz = () => {
    setStep(4);
  };

  const handleResetQuiz = () => {
    setStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#2D2926]/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#EBE7DF] overflow-hidden my-8"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#EBE7DF] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif text-xl font-medium text-[#2D2926]">
              LUMÉRA Skin Diagnostic
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6259] hover:text-[#2D2926] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quiz Steps */}
        <div className="p-6 sm:p-8">
          {step < 4 && (
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-[#8C7D70] mb-2 font-mono uppercase">
                <span>Diagnostic Step {step} of 3</span>
                <span>{Math.round((step / 3) * 100)}% Completed</span>
              </div>
              <div className="w-full h-1.5 bg-[#EBE7DF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D4AF37] transition-all duration-300 rounded-full"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h4 className="font-serif text-2xl font-light text-[#2D2926] mb-2">
                How would you characterize your skin barrier?
              </h4>
              <p className="text-xs text-[#6B6259] mb-6">
                Understanding your lipid mantle allows us to formulate the optimal cellular hydration balance.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { label: 'Dry & Sensitive', desc: 'Prone to tightness, fine flaking, red reactivity, or wind sensitivity.' },
                  { label: 'Combination to Oily', desc: 'Active T-zone shine, visible pores, yet occasionally dehydrated cheeks.' },
                  { label: 'Dehydrated & Dull', desc: 'Lacks radiance, makeup settles in creases, feels fatigue from city life.' },
                  { label: 'Mature & Loss of Firmness', desc: 'Decline in cellular elasticity, deepening expression lines, volume loss.' }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setSkinType(item.label)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start justify-between cursor-pointer ${
                      skinType === item.label
                        ? 'border-[#D4AF37] bg-white ring-2 ring-[#D4AF37]/20 shadow-sm'
                        : 'border-[#EBE7DF] bg-white hover:border-[#D4AF37]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2D2926]">{item.label}</p>
                      <p className="text-xs text-[#6B6259] mt-0.5">{item.desc}</p>
                    </div>
                    {skinType === item.label && (
                      <div className="w-5 h-5 rounded-full bg-[#2D2926] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h4 className="font-serif text-2xl font-light text-[#2D2926] mb-2">
                What is your primary radiance aspiration?
              </h4>
              <p className="text-xs text-[#6B6259] mb-6">
                Our active concentrates are calibrated to target specific bio-pathways.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { label: 'Luminous Glass Glow & Firming', desc: 'Unify skin tone, erase fatigue shadows, and promote mirror-like glass reflection.' },
                  { label: 'Deep Barrier Restoration & Comfort', desc: 'Soothe redness, lock 72h moisture, and rebuild protective ceramide mortar.' },
                  { label: 'Cellular Renewal & Retinol Alternative', desc: 'Smooth fine lines, refine texture with Bakuchiol and Edelweiss stem cells.' },
                  { label: 'Clarifying Pores & Micro-Exfoliation', desc: 'Decongest pores, eliminate dead keratin, and brighten hyperpigmentation.' }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setGoal(item.label)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start justify-between cursor-pointer ${
                      goal === item.label
                        ? 'border-[#D4AF37] bg-white ring-2 ring-[#D4AF37]/20 shadow-sm'
                        : 'border-[#EBE7DF] bg-white hover:border-[#D4AF37]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2D2926]">{item.label}</p>
                      <p className="text-xs text-[#6B6259] mt-0.5">{item.desc}</p>
                    </div>
                    {goal === item.label && (
                      <div className="w-5 h-5 rounded-full bg-[#2D2926] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#8C7D70] hover:text-[#2D2926] cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-8 py-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h4 className="font-serif text-2xl font-light text-[#2D2926] mb-2">
                What sensory experience do you most treasure?
              </h4>
              <p className="text-xs text-[#6B6259] mb-6">
                LUMÉRA treats skincare as both a clinical science and a deeply tranquil evening ritual.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { label: 'Aromatherapeutic Rose de Mai Essence', desc: 'Delicate floral notes hand-distilled in Grasse, calming both mind and barrier.' },
                  { label: 'Ultra-Featherlight Fast Absorption', desc: 'Vanishing cashmere texture that absorbs in seconds with zero residue.' },
                  { label: 'Decadent Satin Emulsion', desc: 'Opulent whipped comfort that leaves a protective cushion on the epidermis.' },
                  { label: 'Complete 3-Step French Ritual', desc: 'Melting cleanser, potent active serum, and lipid-rich recovery cream.' }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setConcern(item.label)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start justify-between cursor-pointer ${
                      concern === item.label
                        ? 'border-[#D4AF37] bg-white ring-2 ring-[#D4AF37]/20 shadow-sm'
                        : 'border-[#EBE7DF] bg-white hover:border-[#D4AF37]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2D2926]">{item.label}</p>
                      <p className="text-xs text-[#6B6259] mt-0.5">{item.desc}</p>
                    </div>
                    {concern === item.label && (
                      <div className="w-5 h-5 rounded-full bg-[#2D2926] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#8C7D70] hover:text-[#2D2926] cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handleCompleteQuiz}
                  className="px-8 py-3 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>Reveal My Bespoke Ritual</span>
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#D4AF37] border border-[#EBE7DF] text-xs font-semibold uppercase tracking-widest mb-3 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Diagnostic Match: {skinType} • {goal}</span>
              </div>

              <h4 className="font-serif text-3xl font-medium text-[#2D2926] mb-2">
                Your Bespoke LUMÉRA Radiance Trio
              </h4>
              <p className="text-xs text-[#6B6259] max-w-lg mx-auto mb-6">
                Our master botanists have formulated this harmonious 3-step ritual to cleanse, regenerate, and seal vital cellular hydration.
              </p>

              {/* Trio Product Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {recommendedProducts.map((p, idx) => (
                  <div key={p.id} className="p-3 bg-white border border-[#EBE7DF] rounded-2xl text-left flex flex-col justify-between shadow-sm">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-[#D4AF37]">
                        Step 0{idx + 1}
                      </span>
                      <img src={p.image} alt={p.name} className="w-full aspect-square object-cover rounded-xl mt-1 mb-2" />
                      <p className="font-serif text-xs font-semibold text-[#2D2926] line-clamp-1">{p.name}</p>
                    </div>
                    <p className="text-xs font-mono text-[#8C7D70] mt-2">
                      {formatPrice(p.price, currency)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bundle Pricing Box */}
              <div className="p-4 bg-white rounded-2xl border border-[#D4AF37]/50 mb-6 flex items-center justify-between shadow-sm">
                <div className="text-left">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] block">
                    Bespoke Routine Special (15% Savings)
                  </span>
                  <span className="text-xs text-[#6B6259]">Includes complimentary luxury linen pouch</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#8C7D70] line-through mr-2">
                    {formatPrice(totalBundlePrice, currency)}
                  </span>
                  <span className="font-serif text-xl font-bold text-[#2D2926]">
                    {formatPrice(discountedBundlePrice, currency)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleResetQuiz}
                  className="px-5 py-3 border border-[#EBE7DF] text-xs font-semibold uppercase tracking-wider text-[#6B6259] rounded-xl hover:bg-[#FAF7F2] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Diagnostic</span>
                </button>

                <button
                  onClick={() => {
                    onAddBundleToCart(recommendedProducts);
                    onClose();
                  }}
                  className="flex-1 py-3.5 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all shadow-xl cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>Add Entire Ritual Trio to Bag • {formatPrice(discountedBundlePrice, currency)}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
