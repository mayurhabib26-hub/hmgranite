import React from 'react';
import { ShieldCheck, Gem, Flame, Sliders, Layers, Clock } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      num: '01',
      icon: Gem,
      title: 'Premium Geological Quality',
      description: 'Carefully selected from the top 5% of natural stone beds, inspected for crystalline uniformity, high mineral density, and total absence of structural fissures.'
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: 'Organic Natural Beauty',
      description: 'Forged over hundreds of millions of years by volcanic pressure, each slab delivers unique mineral strata and light reflections that no synthetic material can ever replicate.'
    },
    {
      num: '03',
      icon: Flame,
      title: 'Exceptional Durability',
      description: 'Naturally rated 6.5 to 7.0 on the Mohs scale. Impervious to cookware heat up to 600°C, knife scratches, UV color fading, and harsh chemical staining.'
    },
    {
      num: '04',
      icon: Sliders,
      title: 'Precision Finishing',
      description: 'Processed with automated Italian multi-head calibrators to guarantee thickness tolerances under ±0.5mm, mirror polishing, and tactile suede leathering.'
    },
    {
      num: '05',
      icon: Layers,
      title: 'Wide Curated Selection',
      description: 'Over 120+ granite varieties in stock—from ultra-pure Absolute Black and pristine Imperial White to exotic Titanium Gold and Emerald Labradorite.'
    },
    {
      num: '06',
      icon: Clock,
      title: 'White-Glove Service',
      description: 'Dedicated architectural stone specialists assisting you through 3D slab visualization, custom cut-to-size lists, crated logistics, and site delivery.'
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#0e0f11] relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
            <span>Engineering & Aesthetics</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4">
            Why Choose Our Granite?
          </h2>

          <p className="text-[#bfbbb2] font-sans text-base sm:text-lg font-light leading-relaxed">
            The standard of excellence for discerning architects, luxury interior designers, and estate builders worldwide.
          </p>
        </div>

        {/* 6 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="p-8 bg-[#141517] border border-white/5 rounded-sm hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-2xl text-[#c5a880]/60 font-light group-hover:text-[#c5a880] transition-colors">
                      {item.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#a39f97] group-hover:text-[#c5a880] transition-colors" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-[#f7f5f0] mb-3 group-hover:text-[#c5a880] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#a39f97] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#6e6b66] group-hover:text-[#a39f97] transition-colors">
                    Aurelia Quality Standard
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
