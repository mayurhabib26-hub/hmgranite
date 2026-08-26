import React, { useState } from 'react';
import { Sparkles, ArrowRight, Layers, Hammer, Home } from 'lucide-react';

export const TransformationShowcase: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      step: '01',
      phase: 'RAW EARTH & EXTRACTION',
      title: 'Untamed Geological Wonder',
      description: 'Solid multi-ton granite blocks are extracted from pristine volcanic deposits in Southern India, Scandinavia, and Brazil. Every block contains unbroken crystalline strata forged through 500 million years of subterranean cooling.',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=85',
      icon: Layers,
      metrics: 'Block Weight: 25 - 35 Metric Tons • Zero Fissure Ultrasonic Tested'
    },
    {
      step: '02',
      phase: 'ATELIER PRECISION PROCESSING',
      title: 'Diamond Slicing & Artisanal Finishing',
      description: 'Computerized multi-wire Italian gang-saws slice the block into 20mm and 30mm jumbo slabs. Multi-head automated calibrators apply diamond abrasive polishing or hand-suede leathering to unleash crystalline optical depth.',
      image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1600&q=85',
      icon: Hammer,
      metrics: 'Thickness Tolerance: ±0.5mm • 5-Axis Waterjet Edge Miter'
    },
    {
      step: '03',
      phase: 'ARCHITECTURAL RESIDENCE',
      title: 'Monolithic Living Masterpiece',
      description: 'Installed as a 5.2-meter seamless cantilevered kitchen island, bookmatched fireplace wall, or floating staircase. The natural stone breathes permanent luxury, warmth, and organic authority into the space.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      icon: Home,
      metrics: 'Heatproof to 600°C • Zero Maintenance Stain Seal'
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#0e0f11] relative border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Transformation Odyssey</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4">
            Raw Stone → Crafted Surface → Luxury Space
          </h2>

          <p className="text-[#bfbbb2] font-sans text-base sm:text-lg font-light leading-relaxed">
            We don’t simply supply natural granite—we bridge the gap between ancient raw earth and timeless architectural landmarks.
          </p>
        </div>

        {/* Step Indicator Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-5 rounded-sm border text-left transition-all duration-300 relative ${
                  isActive
                    ? 'bg-[#181a1e] border-[#c5a880] shadow-xl'
                    : 'bg-[#121316] border-white/5 hover:border-white/20 text-[#a39f97]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs uppercase tracking-[0.2em] font-medium font-sans ${isActive ? 'text-[#c5a880]' : 'text-[#6e6b66]'}`}>
                    Stage {item.step}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#c5a880]' : 'text-[#6e6b66]'}`} />
                </div>
                <h3 className={`font-serif text-lg ${isActive ? 'text-[#f4f2ee]' : 'text-[#a39f97]'}`}>
                  {item.phase}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Dynamic Big Showcase Stage */}
        <div className="bg-[#141517] border border-white/10 rounded-sm overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image Side */}
            <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] overflow-hidden">
              <img
                src={steps[activeStep].image}
                alt={steps[activeStep].title}
                className="w-full h-full object-cover transition-all duration-700 scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:hidden" />

              <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/70 backdrop-blur-md rounded-sm border border-white/10 text-xs uppercase tracking-widest text-[#c5a880]">
                Stage {steps[activeStep].step} of 03
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] block mb-2 font-sans font-medium">
                  {steps[activeStep].phase}
                </span>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#f7f5f0] mb-4">
                  {steps[activeStep].title}
                </h3>

                <p className="text-sm text-[#ccc8bf] font-light leading-relaxed mb-8">
                  {steps[activeStep].description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="p-3.5 bg-black/40 border border-[#c5a880]/20 rounded-sm">
                  <span className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Architectural Standard</span>
                  <span className="text-xs text-[#f4f2ee] font-mono">{steps[activeStep].metrics}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                    className="text-xs uppercase tracking-[0.2em] text-[#c5a880] hover:text-white flex items-center gap-2 font-medium"
                  >
                    <span>Next Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#6e6b66] font-sans">0{activeStep + 1} / 03</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
