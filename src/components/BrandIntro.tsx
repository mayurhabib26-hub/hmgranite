import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, X, Globe, Sparkles, Gem, Layers, Compass } from 'lucide-react';

interface BrandIntroProps {
  onOpenStoryModal?: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = () => {
  const [showStoryModal, setShowStoryModal] = useState(false);

  const pillars = [
    {
      title: 'Carrara & Global Quarry Extraction',
      desc: 'Hand-selected blocks from Mount Betogli in Carrara, the Basque mountains of Spain, and the Deccan crystalline shield.'
    },
    {
      title: 'Precision Diamond Multi-Wire Gang-Sawing',
      desc: 'Computerized Italian diamond wire calibration guaranteeing millimeter-flat jumbo slabs with zero micro-fractures.'
    },
    {
      title: 'Mirrored Bookmatching & Dry-Lay',
      desc: 'Sequentially numbered mirrored slab pairs digitally dry-laid before delivery for continuous flowing veining.'
    },
    {
      title: 'Architectural In-Situ Engineering',
      desc: 'Mitered 40–80mm waterfall edge profiling, laser sink cutouts, and reinforced crating for global residence installation.'
    }
  ];

  return (
    <section id="brand-intro" className="py-24 bg-stone-950 text-stone-100 relative border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual with Marble & Granite Slab in Atelier */}
          <div className="lg:col-span-5 relative">
            <div className="relative group overflow-hidden rounded-2xl border border-stone-800 shadow-2xl bg-stone-900">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85"
                alt="Curated Calacatta Gold Marble Slab in Atelier Showroom"
                className="w-full h-[520px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
              
              {/* Image Badge / Origin tag */}
              <div className="absolute bottom-5 left-5 right-5 p-4 bg-stone-900/90 backdrop-blur-md border border-stone-700/80 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400 block font-mono font-medium">
                      Atelier Slab Gallery & Yard
                    </span>
                    <span className="font-serif text-lg text-stone-100 font-normal">
                      Grade A First-Choice • Calacatta & Granite
                    </span>
                  </div>
                  <Gem className="w-5 h-5 text-amber-400" />
                </div>
              </div>
            </div>

            {/* Accent Floating Mini Card */}
            <div className="hidden sm:block absolute -bottom-6 -right-4 bg-stone-900 border border-amber-500/30 p-4 rounded-xl shadow-2xl max-w-xs backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs uppercase tracking-wider text-stone-200 font-semibold">120+ Curated Slabs</span>
              </div>
              <p className="text-[11px] text-stone-400 leading-relaxed">
                Every single slab in our showroom is 3D laser scanned, photographed in high resolution, and calibrated for architectural specifications.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Core Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono font-medium mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Marble & Natural Stone Atelier</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-100 tracking-tight leading-tight font-light mb-6">
              Geological Mastery. <br />
              <span className="italic text-amber-200 font-normal">Refined for Living Spaces.</span>
            </h2>

            <p className="text-stone-300 font-sans text-base sm:text-lg leading-relaxed font-light mb-8">
              Aurelia Stone operates at the intersection of natural geology and haute architecture. We extract, gang-saw, and finish premier Italian Calacatta and Statuario marbles, exotic Brazilian quartzites, and dense obsidian granites — delivering monumental slabs directly to architects, builders, and discerning homeowners worldwide.
            </p>

            {/* 4 Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="p-4 bg-stone-900/80 border border-stone-800 rounded-xl hover:border-amber-500/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <h3 className="font-serif text-sm font-medium text-stone-100">{pillar.title}</h3>
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed pl-6">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Discover Story Button */}
            <div>
              <button
                id="discover-story-btn"
                onClick={() => setShowStoryModal(true)}
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-amber-300 hover:text-amber-200 font-semibold transition-colors border-b border-amber-400/50 pb-1.5 group"
              >
                <span>Read The Atelier Provenance Story</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Heritage & Story Modal */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button
              onClick={() => setShowStoryModal(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-white p-1 rounded-lg bg-stone-800 hover:bg-stone-700"
              aria-label="Close Story Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 mb-2 font-mono">
              <Globe className="w-4 h-4" />
              <span>The Aurelia Legacy</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-stone-100 mb-4">
              Geological Mastery & Ethical Extraction
            </h3>

            <div className="space-y-4 text-sm text-stone-300 font-light leading-relaxed mb-6">
              <p>
                For over two decades, Aurelia Stone has maintained direct quarry concessions across the Apuan Alps of Carrara (Italy), the metamorphic basins of Brazil, and the crystalline bedrock of India.
              </p>
              <p>
                Unlike standard stone distributors, our geologists physically inspect the quarry extraction benches. We verify crystal density, mineral cohesion, and vein symmetry before raw blocks ever reach the multi-wire saws.
              </p>
              <p>
                Our processing atelier in Verona and Bengaluru integrates 5-axis robotic waterjet cutting and laser calibration. This enables us to create monolithic 5-meter kitchen islands, bookmatched bathroom suites, and bespoke cantilevered stair treads with continuous vein flow for the world's most demanding architectural projects.
              </p>
            </div>

            <div className="p-4 bg-stone-950 border border-stone-800 rounded-xl flex items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-300 block font-semibold">Environmental Stewardship</span>
                <span className="text-xs text-stone-400">100% closed-loop water filtration & solar-assisted diamond sawing.</span>
              </div>
              <button
                onClick={() => setShowStoryModal(false)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold uppercase tracking-wider rounded-lg shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
