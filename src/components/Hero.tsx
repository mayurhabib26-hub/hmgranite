import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles, Layers, Home, Eye, CheckCircle2, ChevronRight } from 'lucide-react';

interface HeroProps {
  onExploreGranites: () => void;
  onRequestQuote: () => void;
  onExploreLookbook?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreGranites,
  onRequestQuote,
  onExploreLookbook,
}) => {
  const [heroMode, setHeroMode] = useState<'slab' | 'installed'>('slab');

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-stone-950 text-stone-100 pt-28 pb-20 border-b border-stone-800"
    >
      {/* Background Texture Display (Toggles between Raw Calacatta Marble Slab and Installed Luxury Villa) */}
      <div className="absolute inset-0 z-0">
        <img
          id="hero-background-image"
          src={
            heroMode === 'slab'
              ? 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=90'
              : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=90'
          }
          alt="Calacatta Gold Italian Marble Slab & Installed Residence"
          className="w-full h-full object-cover object-center transition-all duration-1000 scale-105 opacity-40 filter contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Layered Architectural Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-stone-950/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/80" />
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Atelier Story */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] sm:text-xs uppercase tracking-[0.25em] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Marble & Granite Atelier</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span className="text-stone-300">Italian & Global Slabs</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light tracking-tight text-stone-100 leading-[1.08]">
              Raw Earth Slabs. <br />
              <span className="font-normal italic text-amber-200">Architectural</span> Masterpieces.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-2xl">
              Curating rare Italian Calacatta & Statuario marbles, exotic Brazilian quartzites, and dense architectural granites. Direct from mountain quarries to luxury residences and penthouses.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-explore-slabs-btn"
                onClick={onExploreGranites}
                className="px-7 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-sans font-semibold text-xs uppercase tracking-[0.2em] rounded-xl transition-all duration-300 shadow-xl hover:shadow-amber-500/20 flex items-center gap-2.5 group"
              >
                <span>Browse Slabs & Stones</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#slab-to-residence"
                className="px-6 py-4 bg-stone-900/80 hover:bg-stone-800 border border-stone-700 hover:border-amber-500/50 text-stone-200 font-sans font-medium text-xs uppercase tracking-[0.2em] rounded-xl transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
              >
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Slab ↔ House Lookbook</span>
              </a>

              <button
                onClick={onRequestQuote}
                className="text-stone-400 hover:text-amber-200 text-xs tracking-wider uppercase underline underline-offset-4 transition-colors ml-1"
              >
                Get Atelier Quote
              </button>
            </div>

            {/* Proof Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-stone-800/80 max-w-lg">
              <div>
                <div className="text-2xl font-serif text-amber-200">120+</div>
                <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Slab Varieties in Yard</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-amber-200">330 cm</div>
                <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Jumbo Calibrated Size</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-amber-200">Bookmatch</div>
                <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Mirrored Vein Matching</div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Slab ↔ House Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-5 shadow-2xl backdrop-blur-md relative">
              
              {/* Card Header & Switcher */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-xs font-mono font-medium text-stone-200 uppercase tracking-wider">
                    Live Atelier Showcase
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-lg border border-stone-800">
                  <button
                    onClick={() => setHeroMode('slab')}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-all ${
                      heroMode === 'slab'
                        ? 'bg-amber-500 text-stone-950 font-semibold shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Raw Slab</span>
                  </button>
                  <button
                    onClick={() => setHeroMode('installed')}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-all ${
                      heroMode === 'installed'
                        ? 'bg-amber-500 text-stone-950 font-semibold shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Home className="w-3 h-3" />
                    <span>In Residence</span>
                  </button>
                </div>
              </div>

              {/* Main Image Frame */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-800 bg-stone-950 group">
                <img
                  src={
                    heroMode === 'slab'
                      ? 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85'
                      : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'
                  }
                  alt="Calacatta Gold Showcase"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-stone-700 text-[11px] font-mono text-amber-300">
                  {heroMode === 'slab' ? 'RAW SLAB: Calacatta Gold (Carrara, Italy)' : 'INSTALLED: Lake Como Villa Kitchen Island'}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-xs text-stone-200">
                  <div className="bg-stone-950/85 backdrop-blur-sm p-3 rounded-xl border border-stone-800">
                    <p className="font-semibold text-amber-200">
                      {heroMode === 'slab' ? '20mm Polished Calacatta Gold Marble' : 'Monolithic 4.4m Island with 60mm Mitered Edges'}
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      {heroMode === 'slab'
                        ? 'Hand-selected block from Mount Betogli quarry face. Continuous bookmatch veining.'
                        : 'Installed in a private residence overlooking Lake Como with brushed brass accents.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-4 flex items-center justify-between text-xs text-stone-400 pt-2 border-t border-stone-800/80">
                <span className="flex items-center gap-1 text-stone-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Jumbo Slabs in Yard: 18 Available</span>
                </span>

                <a
                  href="#granite-collection"
                  className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium"
                >
                  <span>View All Marbles</span>
                  <ChevronRight className="w-3 h-3" />
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#brand-intro"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-stone-500 hover:text-amber-300 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Explore Atelier</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce text-amber-400" />
      </a>
    </section>
  );
};
