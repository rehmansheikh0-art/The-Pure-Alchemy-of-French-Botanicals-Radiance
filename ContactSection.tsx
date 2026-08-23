import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  onNotify: (title: string, message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNotify }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Personal Skin Consultation',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    onNotify(
      'Message Received',
      'Our Parisian Skincare Concierge will respond to your inquiry within 24 hours.'
    );
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Parisian Concierge Service</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D2926]">
            Connect with LUMÉRA
          </h2>
          <p className="text-sm text-[#6B6259] mt-3">
            Our master aestheticians and concierge advisors are at your service for personalized routine diagnostics and order care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#EBE7DF] shadow-xl">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#2D2926] mb-2">
                  Inquiry Transmitted
                </h3>
                <p className="text-xs text-[#6B6259] max-w-md mx-auto mb-6">
                  Thank you for writing to our atelier. A Senior Skincare Concierge will review your request and get in touch with you shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', email: '', subject: 'Personal Skin Consultation', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl border border-[#2D2926] text-xs font-semibold uppercase tracking-wider text-[#2D2926] hover:bg-[#2D2926] hover:text-[#FDFBF7] transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Madeleine Laurent"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. madeleine@domaine.fr"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    Nature of Inquiry
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                  >
                    <option value="Personal Skin Consultation">Personalized Skin Diagnostic & Advice</option>
                    <option value="Order & VIP Tracking">Order Status & Courier Inquiries</option>
                    <option value="Atelier Partnerships">Press, Boutique & Hotel Amenities</option>
                    <option value="Ingredient Formulation">Ingredient Sourcing & Clean Chemistry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="How may our aestheticians assist your skincare journey today?..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE7DF] rounded-xl text-xs text-[#2D2926] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#2D2926] hover:bg-[#D4AF37] hover:text-[#2D2926] text-[#FDFBF7] rounded-xl text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#D4AF37]" />
                  <span>Transmit Inquiry to Concierge</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Atelier Locations & Hours */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#2D2926] mb-4">
                Atelier Concierge & Salons
              </h3>
              <p className="text-xs text-[#6B6259] leading-relaxed mb-6">
                Our global flagship ateliers welcome you for private skin diagnostic consultations, bespoke formulation blends, and seasonal ritual treatments.
              </p>

              {/* Contact details */}
              <div className="space-y-4 text-xs text-[#6B6259]">
                <div className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div>
                    <span className="font-semibold text-[#2D2926]">Email Concierge:</span>
                    <p className="text-[#8C7D70]">concierge@lumera-skincare.fr</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div>
                    <span className="font-semibold text-[#2D2926]">Private Line:</span>
                    <p className="text-[#8C7D70]">+33 (0)1 42 68 90 00 (Paris)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div>
                    <span className="font-semibold text-[#2D2926]">Atelier Hours:</span>
                    <p className="text-[#8C7D70]">Monday – Saturday: 9:00 – 19:00 CET</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Flagship Boutiques */}
            <div className="pt-6 border-t border-[#EBE7DF]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2D2926] mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                Global Flagships
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <p className="font-serif font-bold text-[#2D2926]">Paris</p>
                  <p className="text-[11px] text-[#8C7D70]">18 Place Vendôme, 75001</p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <p className="font-serif font-bold text-[#2D2926]">New York</p>
                  <p className="text-[11px] text-[#8C7D70]">740 Madison Avenue, NY</p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <p className="font-serif font-bold text-[#2D2926]">London</p>
                  <p className="text-[11px] text-[#8C7D70]">24 Mount Street, Mayfair</p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-[#EBE7DF] shadow-sm">
                  <p className="font-serif font-bold text-[#2D2926]">Tokyo</p>
                  <p className="text-[11px] text-[#8C7D70]">6-10-1 Ginza, Chuo-ku</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
