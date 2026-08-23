import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Flower2, ShieldCheck, HeartHandshake } from 'lucide-react';

export const AboutBrand: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FDFBF7] border-y border-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Imagery Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/20">
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85"
                alt="LUMÉRA Botanical Extraction in Grasse"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-[#D4AF37]/20 shadow-xl">
                <p className="font-serif italic text-base sm:text-lg text-[#2D2926] leading-snug">
                  “We do not mask skin. We awaken its ancestral, cellular memory of pristine youth and light.”
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mt-2">
                  — Hélène de Valois, Founder & Master Botanist
                </p>
              </div>
            </div>

            {/* Decorative French Stamp Pill */}
            <div className="absolute -top-4 -left-4 p-4 rounded-2xl bg-[#2D2926] text-[#FDFBF7] border border-[#D4AF37]/40 shadow-xl hidden sm:flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Origin Confirmed</p>
                <p className="font-serif text-xs text-[#FDFBF7]">Grasse & French Alps</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Story & Formulation Philosophy */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Flower2 className="w-3.5 h-3.5" />
              <span>Haute Botanique Heritage</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D2926] leading-tight">
              Where Ancient French Flora Meets <br />
              <span className="italic font-serif text-[#D4AF37]">Cellular Longevity</span>
            </h2>

            <p className="text-sm sm:text-base text-[#6B6259] leading-relaxed">
              Founded amidst the centuries-old flower fields of Grasse on the French Riviera, LUMÉRA was born from a singular obsession: to liberate luxury skincare from synthetic petroleum fillers and volatile perfumes.
            </p>

            <p className="text-sm text-[#6B6259] leading-relaxed">
              Every drop is distilled from rare biodynamic harvests—high-altitude Swiss Alpine Edelweiss, hand-picked Rose de Mai petals, and wild white truffles. Our proprietary cold-bio-fermentation preserves 99.4% of delicate enzymes and antioxidants, delivering unmatched cellular nourishment directly to your skin barrier.
            </p>

            {/* Three Pillar Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EBE7DF]">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#EBE7DF] shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2D2926]">
                    0% Compromise
                  </h4>
                  <p className="text-[11px] text-[#6B6259] mt-0.5">
                    Free from parabens, phthalates, synthetic fragrance, sulfates & silicones.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#EBE7DF] shadow-sm">
                <HeartHandshake className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2D2926]">
                    Biodiversity First
                  </h4>
                  <p className="text-[11px] text-[#6B6259] mt-0.5">
                    100% fair-trade French botanical farming supporting native pollinators.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
