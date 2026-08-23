import React from 'react';
import { Sparkles, ShieldCheck, Heart, Leaf, Award, Instagram, Twitter, Facebook } from 'lucide-react';

interface FooterProps {
  onOpenQuiz: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuiz }) => {
  return (
    <footer className="bg-[#2D2926] text-[#FDFBF7] border-t border-[#D4AF37]/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badges / Certifications Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-white/10 text-center">
          <div className="flex flex-col items-center gap-2">
            <Leaf className="w-6 h-6 text-[#D4AF37]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FDFBF7]">
              100% Certified Organic
            </span>
            <span className="text-[11px] text-[#FDFBF7]/60">Pure biodynamic crops from Grasse</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FDFBF7]">
              Cruelty-Free Certified
            </span>
            <span className="text-[11px] text-[#FDFBF7]/60">Leaping Bunny international approval</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Award className="w-6 h-6 text-[#D4AF37]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FDFBF7]">
              Dermatologist Validated
            </span>
            <span className="text-[11px] text-[#FDFBF7]/60">Clinically tested for high skin tolerance</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FDFBF7]">
              Swiss Biophotonic Glass
            </span>
            <span className="text-[11px] text-[#FDFBF7]/60">Miron glass light protection</span>
          </div>
        </div>

        {/* Main Footer Links & Manifesto */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-14">
          
          {/* Brand Manifesto (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-serif text-2xl tracking-[0.25em] uppercase font-semibold text-[#FDFBF7] block">
              LUMÉRA
            </span>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-medium">
              Haute Botanique Paris
            </p>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed max-w-sm">
              Artisanal French skincare marrying rare mountain botanicals with cellular bio-fermentation. Hand-bottled in Grasse to awaken skin luminosity, firmness, and tranquility.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#2D2926] flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#2D2926] flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#2D2926] flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: The Collection */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              The Collection
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FDFBF7]/75">
              <li><a href="#shop" className="hover:text-[#D4AF37] transition-colors">All Formulations</a></li>
              <li><a href="#shop" className="hover:text-[#D4AF37] transition-colors">Active Serums</a></li>
              <li><a href="#shop" className="hover:text-[#D4AF37] transition-colors">Radiance Moisturizers</a></li>
              <li><a href="#shop" className="hover:text-[#D4AF37] transition-colors">Gentle Cleansers</a></li>
              <li><a href="#shop" className="hover:text-[#D4AF37] transition-colors">Nocturnal Elixirs</a></li>
            </ul>
          </div>

          {/* Column 2: The Maison */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              The Maison
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FDFBF7]/75">
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">Our Grasse Heritage</a></li>
              <li><a href="#why-us" className="hover:text-[#D4AF37] transition-colors">Why LUMÉRA</a></li>
              <li><button onClick={onOpenQuiz} className="hover:text-[#D4AF37] transition-colors text-left cursor-pointer">Skin Diagnostic Quiz</button></li>
              <li><a href="#reviews" className="hover:text-[#D4AF37] transition-colors">Customer Testimonials</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">Clean Alchemy Standards</a></li>
            </ul>
          </div>

          {/* Column 3: Concierge Care */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Concierge Care
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FDFBF7]/75">
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact Concierge</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Worldwide Shipping & Customs</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Complimentary Returns</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Boutique Locations</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Press & Wholesale</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FDFBF7]/50">
          <p>© 2026 LUMÉRA Haute Botanique Paris S.A.S. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#D4AF37]">Privacy Protocol</a>
            <a href="#" className="hover:text-[#D4AF37]">Terms of Maison Service</a>
            <a href="#" className="hover:text-[#D4AF37]">Ethical Sourcing Transparency</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
