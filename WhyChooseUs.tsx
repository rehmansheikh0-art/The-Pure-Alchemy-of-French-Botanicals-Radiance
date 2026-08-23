import React from 'react';
import { Sparkles, FlaskConical, SunMedium, ShieldAlert, Recycle } from 'lucide-react';

const BENEFITS = [
  {
    icon: FlaskConical,
    title: 'Cold Bio-Fermented Actives',
    frenchSubtitle: 'Fermentation Botanique à Froid',
    description: 'Our proprietary 28-day slow bio-fermentation breaks botanical molecules into micro-lipids, allowing deep dermal penetration without greasy surface residue.'
  },
  {
    icon: SunMedium,
    title: 'Miron Violet Glass Flacons',
    frenchSubtitle: 'Protection Phototonique Supérieure',
    description: 'We encase every elixir in Swiss biophotonic violet glass that blocks harmful visible light spectrums, preserving live botanical enzymes without chemical preservatives.'
  },
  {
    icon: Sparkles,
    title: 'Clinically Proven Efficacy',
    frenchSubtitle: 'Validation Clinique & Dermatologique',
    description: 'Independent clinical trials show a 218% increase in natural collagen synthesis and 72-hour sustained moisture retention across diverse skin profiles.'
  },
  {
    icon: Recycle,
    title: 'Sustainable Refill Architecture',
    frenchSubtitle: 'Luxe Circulaire Éco-Responsable',
    description: '100% carbon-neutral European fulfillment, endlessly recyclable heavy French glass, and refill carafes that reduce packaging waste by up to 78%.'
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Four Pillars of Excellence</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#2D2926]">
            Why Discerning Skin Chooses LUMÉRA
          </h2>
          <p className="text-sm text-[#6B6259] mt-3">
            An uncompromising standard of clean luxury science, botanical precision, and sensory opulence.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-white/90 backdrop-blur-sm border border-[#EBE7DF] rounded-3xl transition-all duration-300 hover:shadow-2xl hover:border-[#D4AF37]/50 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#2D2926] group-hover:text-[#D4AF37] flex items-center justify-center mb-6 transition-colors duration-300 border border-[#D4AF37]/20 shadow-sm">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#2D2926] mb-1">
                    {benefit.title}
                  </h3>

                  <p className="text-[11px] font-serif italic text-[#D4AF37] mb-4">
                    {benefit.frenchSubtitle}
                  </p>

                  <p className="text-xs text-[#6B6259] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EBE7DF] flex items-center justify-between text-[11px] text-[#8C7D70] font-mono">
                  <span>Pillar 0{index + 1}</span>
                  <span className="text-[#D4AF37] font-semibold">100% Guaranteed</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
