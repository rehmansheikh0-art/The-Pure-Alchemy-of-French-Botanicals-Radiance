import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Heart, ShoppingBag, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            id={`toast-${toast.id}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto bg-[#2D2926] text-[#FDFBF7] border border-[#D4AF37]/40 shadow-2xl p-4 rounded-2xl flex items-center gap-3 backdrop-blur-md"
          >
            {toast.image ? (
              <img
                src={toast.image}
                alt={toast.title}
                className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/40 shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                {toast.type === 'cart' && <ShoppingBag className="w-5 h-5" />}
                {toast.type === 'wishlist' && <Heart className="w-5 h-5 fill-[#D4AF37]" />}
                {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />}
                {toast.type === 'info' && <Info className="w-5 h-5 text-[#D4AF37]" />}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#D4AF37] font-semibold truncate">
                {toast.title}
              </p>
              <p className="text-xs font-sans text-[#FDFBF7]/90 line-clamp-2">
                {toast.message}
              </p>
            </div>

            <button
              onClick={() => onDismiss(toast.id)}
              className="text-[#FDFBF7]/50 hover:text-[#FDFBF7] p-1 transition-colors cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
