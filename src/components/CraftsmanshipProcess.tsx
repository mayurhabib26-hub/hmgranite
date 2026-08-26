import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { CRAFTSMANSHIP_STAGES } from '../data/content';

export const CraftsmanshipProcess: React.FC = () => {
  return (
    <section id="craftsmanship" className="py-24 sm:py-32 bg-[#0e0f11] relative border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Engineering & Atelier</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4">
            From Earth to Exceptional
          </h2>

          <p className="text-[#bfbbb2] font-sans text-base sm:text-lg font-light leading-relaxed">
            Six disciplined stages of geological curation, Italian diamond wire slicing, and rigorous ultrasonic testing that ensure lifetime architectural perfection.
          </p>
        </div>

        {/* 6 Stage Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CRAFTSMANSHIP_STAGES.map((stage) => (
            <div
              key={stage.number}
              className="bg-[#141517] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between group hover:border-[#c5a880]/50 transition-all duration-300 shadow-xl"
            >
              {/* Stage Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/60">
                <img
                  src={stage.image}
                  alt={`Aurelia Craftsmanship Stage ${stage.number}: ${stage.title}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                {/* Stage Number Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-md rounded-sm border border-white/10 text-xs font-serif text-[#c5a880]">
                  {stage.number}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-xs uppercase tracking-wider text-[#dcd7ce]">
                  <span className="text-[#c5a880] block text-[10px]">{stage.subtitle}</span>
                  <span className="font-serif text-base text-[#f4f2ee]">{stage.title}</span>
                </div>
              </div>

              {/* Stage Text Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-[#bfbbb2] font-light leading-relaxed mb-4">
                  {stage.description}
                </p>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] uppercase tracking-wider text-[#6e6b66] group-hover:text-[#a39f97] transition-colors">
                  <span>ISO 9001 Atelier Standard</span>
                  <span className="font-mono text-[#c5a880]">Step {stage.number}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
