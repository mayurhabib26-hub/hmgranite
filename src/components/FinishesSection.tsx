import React, { useState } from 'react';
import { Sparkles, Eye, Check } from 'lucide-react';
import { FINISHES_DATA } from '../data/finishes';

export const FinishesSection: React.FC = () => {
  const [activeFinishId, setActiveFinishId] = useState<string>(FINISHES_DATA[0].id);

  const activeFinish = FINISHES_DATA.find((f) => f.id === activeFinishId) || FINISHES_DATA[0];

  return (
    <section id="finishes" className="py-24 sm:py-32 bg-[#0c0d0e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tactile Dimensions</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4">
            Surface. Texture. Character.
          </h2>

          <p className="text-[#bfbbb2] font-sans text-base sm:text-lg font-light leading-relaxed">
            The finish dictates how natural light, shadow, and human touch interact with the stone. Each surface finish unlocks a different dimension of mineral character.
          </p>
        </div>

        {/* Finish Selector Buttons */}
        <div className="flex items-center justify-start lg:justify-center overflow-x-auto pb-4 mb-12 no-scrollbar gap-2 sm:gap-3">
          {FINISHES_DATA.map((finish) => (
            <button
              key={finish.id}
              onClick={() => setActiveFinishId(finish.id)}
              className={`px-5 py-3 text-xs uppercase tracking-[0.2em] rounded-sm transition-all duration-300 whitespace-nowrap border ${
                activeFinishId === finish.id
                  ? 'bg-[#c5a880] text-[#0c0d0e] border-[#c5a880] font-semibold shadow-lg'
                  : 'bg-[#141517] text-[#a39f97] border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              {finish.name} Finish
            </button>
          ))}
        </div>

        {/* Dynamic Big Interactive Finish Showcase */}
        <div className="bg-[#141517] border border-white/10 rounded-sm p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Macro High-Res Texture Visual */}
            <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] rounded-sm overflow-hidden border border-white/10 group">
              <img
                src={activeFinish.macroImage}
                alt={`${activeFinish.name} Granite Finish Macro Texture`}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              {/* Reflection tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/70 backdrop-blur-md p-3.5 rounded-sm border border-white/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880] block font-sans">
                    Luster Characteristic
                  </span>
                  <span className="font-serif text-base text-[#f4f2ee]">
                    {activeFinish.reflectionLevel}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#a39f97] border border-white/10 px-2.5 py-1 rounded">
                  Macro 1:1
                </span>
              </div>
            </div>

            {/* Right: Architectural Finish Specifications */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-sans font-medium mb-1 block">
                  Artisanal Treatment
                </span>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#f7f5f0] mb-2">
                  {activeFinish.name} Granite
                </h3>

                <p className="text-xs text-[#c5a880] uppercase tracking-wider font-sans mb-4">
                  {activeFinish.tag}
                </p>

                <p className="text-sm text-[#ccc8bf] font-light leading-relaxed mb-6">
                  {activeFinish.description}
                </p>

                {/* Tactile and Application Breakdown */}
                <div className="space-y-4 bg-[#0e0f11] p-5 rounded-sm border border-white/5 text-xs">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#a39f97] block mb-1">
                      Tactile Sensation:
                    </span>
                    <p className="text-[#f4f2ee] font-light">
                      {activeFinish.textureFeel}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#a39f97] block mb-1">
                      Architectural Recommendation:
                    </span>
                    <p className="text-[#c5a880] font-light">
                      {activeFinish.bestFor}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Request Info */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#a39f97]">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>Available across all 120+ granite varieties</span>
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
