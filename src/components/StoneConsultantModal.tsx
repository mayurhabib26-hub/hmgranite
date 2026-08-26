import React, { useState } from 'react';
import { X, Sparkles, Compass, CheckCircle2, ArrowRight, Box, Layers } from 'lucide-react';
import { GRANITES_DATA } from '../data/granites';
import { GraniteProduct } from '../types';

interface StoneConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGranite: (granite: GraniteProduct) => void;
  onRequestQuote: (context: string) => void;
  onToggleSample: (id: string) => void;
  selectedSamples: string[];
}

export const StoneConsultantModal: React.FC<StoneConsultantModalProps> = ({
  isOpen,
  onClose,
  onSelectGranite,
  onRequestQuote,
  onToggleSample,
  selectedSamples,
}) => {
  if (!isOpen) return null;

  const [projectSpace, setProjectSpace] = useState<'kitchen' | 'bathroom' | 'commercial' | 'facade' | 'living'>('kitchen');
  const [styleTone, setStyleTone] = useState<'minimal_dark' | 'bright_ethereal' | 'warm_organic' | 'exotic_dramatic'>('minimal_dark');
  const [finishPreference, setFinishPreference] = useState<'polished' | 'honed' | 'leathered'>('honed');

  const recommendations = React.useMemo(() => {
    let matches: GraniteProduct[] = [];

    if (styleTone === 'minimal_dark') {
      matches = GRANITES_DATA.filter((g) => ['absolute-black', 'steel-grey', 'black-galaxy'].includes(g.id));
    } else if (styleTone === 'bright_ethereal') {
      matches = GRANITES_DATA.filter((g) => ['imperial-white', 'alaska-white', 'moon-white'].includes(g.id));
    } else if (styleTone === 'warm_organic') {
      matches = GRANITES_DATA.filter((g) => ['tan-brown', 'coffee-brown', 'steel-grey'].includes(g.id));
    } else {
      matches = GRANITES_DATA.filter((g) => ['titanium-gold', 'emerald-green-exotic', 'red-multicolor'].includes(g.id));
    }

    return matches.length > 0 ? matches : GRANITES_DATA.slice(0, 3);
  }, [styleTone, projectSpace]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-fadeIn overflow-y-auto">
      <div className="bg-[#121316] border border-white/10 rounded-sm max-w-4xl w-full my-auto overflow-hidden shadow-2xl relative flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/10 flex items-center justify-between bg-[#0e0f11]">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a880] mb-1 font-sans">
              <Sparkles className="w-4 h-4" />
              <span>Architectural Material Advisor</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#f7f5f0]">
              Curate the Ideal Granite Specification
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#a39f97] hover:text-white bg-white/5 rounded-full"
            aria-label="Close Advisor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* 1. Project Type */}
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-[#a39f97] block mb-3 font-sans">
              1. What space are you designing?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 'kitchen', label: 'Culinary Island' },
                { id: 'bathroom', label: 'Master Spa Suite' },
                { id: 'living', label: 'Feature Wall / Fireplace' },
                { id: 'commercial', label: 'Hotel / Office Lobby' },
                { id: 'facade', label: 'Exterior Facade' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setProjectSpace(item.id as any)}
                  className={`p-3 rounded-sm text-xs border text-center transition-all ${
                    projectSpace === item.id
                      ? 'border-[#c5a880] text-[#c5a880] bg-[#c5a880]/10 font-medium'
                      : 'border-white/5 text-[#a39f97] hover:border-white/20 hover:text-white bg-[#16181b]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Visual Palette / Atmosphere */}
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-[#a39f97] block mb-3 font-sans">
              2. Desired Aesthetic Mood:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'minimal_dark', title: 'Minimalist Obsidian & Charcoal', desc: 'Monolithic deep blacks, fine quartz, and serene modern composure.' },
                { id: 'bright_ethereal', title: 'Luminous Alabaster & Silver', desc: 'Soft white crystalline fields reflecting abundant natural daylight.' },
                { id: 'warm_organic', title: 'Earth Tones, Cognac & Walnut', desc: 'Rich coffee, chestnut, and mineral garnets harmonizing with wood.' },
                { id: 'exotic_dramatic', title: 'Dramatic Statement & Gold Veining', desc: 'High-contrast fluid rivers of liquid gold and emerald labradorite.' },
              ].map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => setStyleTone(mood.id as any)}
                  className={`p-4 rounded-sm text-left border transition-all ${
                    styleTone === mood.id
                      ? 'border-[#c5a880] bg-[#16181b] ring-1 ring-[#c5a880]'
                      : 'border-white/5 bg-[#141517] hover:border-white/20'
                  }`}
                >
                  <span className={`text-xs font-serif block mb-1 ${styleTone === mood.id ? 'text-[#c5a880]' : 'text-[#f4f2ee]'}`}>
                    {mood.title}
                  </span>
                  <span className="text-[11px] text-[#a39f97] leading-relaxed block font-light">
                    {mood.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Curated Recommendations Output */}
          <div className="pt-4 border-t border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#c5a880] font-sans font-medium">
                Recommended Atelier Selections:
              </span>
              <span className="text-[11px] text-[#a39f97]">Based on your project parameters</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {recommendations.map((granite) => {
                const isSample = selectedSamples.includes(granite.id);
                return (
                  <div
                    key={granite.id}
                    className="p-3.5 bg-[#16181b] border border-white/10 rounded-sm flex flex-col justify-between"
                  >
                    <div>
                      <img
                        src={granite.slabImage || granite.mainImage}
                        alt={granite.name}
                        className="w-full h-28 object-cover rounded-sm mb-2.5"
                        referrerPolicy="no-referrer"
                      />
                      <h4 className="font-serif text-lg text-[#f4f2ee]">{granite.name}</h4>
                      <p className="text-[11px] text-[#a39f97] mb-2">{granite.color}</p>
                      <p className="text-[11px] text-[#ccc8bf] line-clamp-2 mb-3 leading-relaxed font-light">
                        {granite.architecturalNotes}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <button
                        onClick={() => {
                          onClose();
                          onSelectGranite(granite);
                        }}
                        className="w-full py-1.5 bg-[#c5a880] text-black text-xs font-semibold uppercase tracking-wider rounded-sm"
                      >
                        Inspect Slabs
                      </button>

                      <button
                        onClick={() => onToggleSample(granite.id)}
                        className={`w-full py-1 text-[11px] uppercase tracking-wider rounded-sm border ${
                          isSample
                            ? 'border-[#c5a880] text-[#c5a880]'
                            : 'border-white/10 text-[#a39f97] hover:text-white'
                        }`}
                      >
                        {isSample ? 'In Sample Kit' : '+ Add to Sample Box'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-white/10 bg-[#0e0f11] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#a39f97] text-center sm:text-left">
            Have custom CAD drawings or bill of quantities?
          </span>
          <button
            onClick={() => {
              onClose();
              onRequestQuote(`Consultation for ${projectSpace} space`);
            }}
            className="w-full sm:w-auto px-6 py-3 bg-[#c5a880] hover:bg-[#b8986c] text-[#0c0d0e] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>Request Bespoke Project Specification</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
