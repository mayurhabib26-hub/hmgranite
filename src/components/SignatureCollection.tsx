import React from 'react';
import { ArrowUpRight, Crown, Sparkles, Layers, CheckCircle2 } from 'lucide-react';

interface SignatureCollectionProps {
  onExploreSignature: () => void;
  onRequestQuote: (name?: string) => void;
}

export const SignatureCollection: React.FC<SignatureCollectionProps> = ({
  onExploreSignature,
  onRequestQuote,
}) => {
  return (
    <section
      id="signature"
      className="relative min-h-[85vh] py-28 flex items-center justify-center overflow-hidden bg-stone-950 border-t border-b border-stone-800 text-stone-100"
    >
      {/* Background High-Resolution Calacatta Gold & Statuario Bookmatched Marble Visual */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=90"
          alt="The Signature Marble & Granite Collection - Bookmatched Exotic Masterpiece"
          className="w-full h-full object-cover object-center scale-105 opacity-35 transition-transform duration-1000 ease-out filter contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-stone-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-stone-900/80 backdrop-blur-md text-amber-300 text-xs uppercase tracking-[0.25em] font-mono mb-8">
          <Crown className="w-3.5 h-3.5 text-amber-400" />
          <span>Haute Marble & Granite Curation</span>
        </div>

        {/* Title */}
        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-stone-100 tracking-tight uppercase font-light mb-6 text-balance leading-[1.08]">
          The Signature <br />
          <span className="italic font-normal text-amber-200">Slab Collection</span>
        </h2>

        {/* Cinematic Narrative */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-stone-300 max-w-2xl font-light leading-relaxed tracking-wide mb-10 text-balance">
          Bookmatched Italian Calacatta Gold, mirrored Statuario Extra, and molten Titanium Gold. Museum-grade natural monoliths reserved for architectural residences and luxury penthouses.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <button
            id="explore-signature-btn"
            onClick={onExploreSignature}
            className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-sans font-semibold text-xs uppercase tracking-[0.2em] rounded-xl transition-all duration-300 shadow-xl hover:shadow-amber-500/20 flex items-center justify-center gap-2.5 group"
          >
            <span>Explore Signature Marbles</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href="#slab-to-residence"
            className="w-full sm:w-auto px-8 py-4 bg-stone-900/90 hover:bg-stone-800 border border-stone-700 hover:border-amber-500 text-stone-200 font-sans font-medium text-xs uppercase tracking-[0.2em] rounded-xl transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2"
          >
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Compare Slab vs. Home</span>
          </a>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-3xl w-full text-left">
          <div className="p-5 bg-stone-900/80 border border-stone-800 backdrop-blur-sm rounded-xl">
            <span className="text-xs uppercase tracking-wider text-amber-300 font-mono block mb-1">Bookmatched Harmony</span>
            <p className="text-xs text-stone-400 leading-relaxed">Sequential slab pairings offering mirrored geological veins for grand fireplaces and master ensuites.</p>
          </div>

          <div className="p-5 bg-stone-900/80 border border-stone-800 backdrop-blur-sm rounded-xl">
            <span className="text-xs uppercase tracking-wider text-amber-300 font-mono block mb-1">Jumbo Dimensions</span>
            <p className="text-xs text-stone-400 leading-relaxed">Single continuous slabs reaching up to 3.4 meters for seamless monolithic waterfall islands.</p>
          </div>

          <div className="p-5 bg-stone-900/80 border border-stone-800 backdrop-blur-sm rounded-xl">
            <span className="text-xs uppercase tracking-wider text-amber-300 font-mono block mb-1">Verified Provenance</span>
            <p className="text-xs text-stone-400 leading-relaxed">Certificate documenting direct quarry extraction, laser flatness scans, and zero micro-fracturing.</p>
          </div>
        </div>

      </div>
    </section>
  );
};
