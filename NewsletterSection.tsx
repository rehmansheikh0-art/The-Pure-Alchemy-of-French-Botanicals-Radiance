import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Mail, CheckCircle2, Copy, ArrowRight } from 'lucide-react';

interface NewsletterSectionProps {
  onNotify: (title: string, message: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onNotify }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const promoCode = 'LUMERA15';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    onNotify(
      'Bienvenue to LUMÉRA',
      'You are now enrolled in the Private Connoisseurs Circle. Use code LUMERA15 for 15% off.'
    );
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(promoCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
    onNotify('Code Copied', 'Promo voucher LUMERA15 copied to your clipboard.');
  };

  return (
    <section className="py-20 sm:py-24 bg-[#2D2926] text-[#FDFBF7] relative overflow-hidden">
      {/* Decorative ambient subtle background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Private Atelier Invitation</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#FDFBF7] tracking-tight mb-4">
          Join the LUMÉRA Connoisseurs Circle
        </h2>

        <p className="text-sm text-[#FDFBF7]/75 max-w-xl mx-auto leading-relaxed mb-8">
          Receive complimentary access to private seasonal botanical harvests, invitations to virtual Parisian masterclasses, and an immediate 15% privilege on your first ritual.
        </p>

        {isSubscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-3xl bg-white/10 border border-[#D4AF37]/40 max-w-md mx-auto backdrop-blur-md"
          >
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-medium text-[#FDFBF7] mb-1">
              Merci & Welcome
            </h3>
            <p className="text-xs text-[#FDFBF7]/80 mb-4">
              Your exclusive 15% welcome privilege voucher is ready:
            </p>

            <div className="flex items-center justify-between p-3 bg-white text-[#2D2926] rounded-xl font-mono text-sm font-bold shadow-md">
              <span>{promoCode}</span>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 text-xs text-[#D4AF37] hover:text-[#2D2926] font-sans font-semibold uppercase tracking-wider"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedCode ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-[#8C7D70] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-4 bg-white/10 border border-[#D4AF37]/30 rounded-2xl text-xs sm:text-sm text-[#FDFBF7] placeholder:text-[#FDFBF7]/40 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-[#D4AF37] hover:bg-white text-[#2D2926] rounded-2xl text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer font-sans"
            >
              <span>Join Atelier</span>
              <ArrowRight className="w-4 h-4 text-[#2D2926]" />
            </button>
          </form>
        )}

        <p className="text-[11px] text-[#FDFBF7]/40 mt-4">
          We honor your privacy with utmost reverence. Unsubscribe at any time with one click.
        </p>

      </div>
    </section>
  );
};
