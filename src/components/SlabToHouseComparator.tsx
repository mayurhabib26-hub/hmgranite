import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Layers, 
  Home, 
  ArrowRight, 
  Sliders, 
  CheckCircle2, 
  Eye, 
  Compass, 
  Maximize2,
  PackageCheck,
  ChevronRight,
  SplitSquareVertical,
  Columns
} from 'lucide-react';
import { GraniteProduct } from '../types';

interface SlabToHouseComparatorProps {
  stones: GraniteProduct[];
  onSelectStone: (stone: GraniteProduct) => void;
  onOpenSampleKit?: () => void;
}

export const SlabToHouseComparator: React.FC<SlabToHouseComparatorProps> = ({
  stones,
  onSelectStone,
  onOpenSampleKit
}) => {
  const [selectedStoneId, setSelectedStoneId] = useState<string>(stones[0]?.id || 'calacatta-gold-marble');
  const [viewMode, setViewMode] = useState<'split' | 'slider' | 'slab' | 'house'>('split');
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const currentStone = stones.find(s => s.id === selectedStoneId) || stones[0];

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'click') return;
    const container = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((clientX - container.left) / container.width) * 100;
    setSliderPosition(Math.max(5, Math.min(95, position)));
  };

  return (
    <section id="slab-to-residence" className="py-24 bg-stone-950 text-stone-100 relative overflow-hidden border-t border-b border-stone-800">
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium uppercase tracking-widest mb-4">
            <SplitSquareVertical className="w-3.5 h-3.5" />
            <span>Slab to Living Space Companion</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light tracking-tight text-stone-100">
            From Raw Quarry Slab <span className="font-normal text-amber-200">To House Reality</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400 font-light leading-relaxed">
            See how single jumbo marble and granite slabs from our atelier transform into iconic waterfall kitchen islands, bookmatched master ensuites, and monolithic architectural walls.
          </p>
        </div>

        {/* Stone Selector Carousel / Tabs */}
        <div className="mb-8 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-stone-950">
          <div className="flex gap-3 min-w-max">
            {stones.map((stone) => {
              const isSelected = stone.id === currentStone.id;
              return (
                <button
                  key={stone.id}
                  id={`select-stone-${stone.id}`}
                  onClick={() => setSelectedStoneId(stone.id)}
                  className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 border text-left ${
                    isSelected
                      ? 'bg-stone-900 border-amber-500/60 shadow-lg shadow-amber-950/40 text-stone-100 ring-1 ring-amber-500/30'
                      : 'bg-stone-900/60 border-stone-800/80 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                  }`}
                >
                  <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-stone-700 flex-shrink-0">
                    <img
                      src={stone.slabImage}
                      alt={stone.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold tracking-wide whitespace-nowrap">{stone.name}</span>
                      <span className={`text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded ${
                        stone.materialType === 'Marble'
                          ? 'bg-amber-900/40 text-amber-300 border border-amber-800/50'
                          : stone.materialType === 'Quartzite'
                          ? 'bg-cyan-900/40 text-cyan-300 border border-cyan-800/50'
                          : 'bg-stone-800 text-stone-300'
                      }`}>
                        {stone.materialType}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-400 font-light truncate max-w-[140px]">
                      {stone.origin.split(',')[0]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* View Mode Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-1">
          <div className="flex items-center gap-2 bg-stone-900/80 p-1 rounded-xl border border-stone-800">
            <button
              onClick={() => setViewMode('split')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'split' 
                  ? 'bg-amber-500 text-stone-950 shadow-md font-semibold' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Side-by-Side</span>
            </button>
            <button
              onClick={() => setViewMode('slider')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'slider' 
                  ? 'bg-amber-500 text-stone-950 shadow-md font-semibold' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Interactive Wipe Slider</span>
            </button>
            <button
              onClick={() => setViewMode('slab')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'slab' 
                  ? 'bg-amber-500 text-stone-950 shadow-md font-semibold' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Raw Slab Focus</span>
            </button>
            <button
              onClick={() => setViewMode('house')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'house' 
                  ? 'bg-amber-500 text-stone-950 shadow-md font-semibold' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>House Installation</span>
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Quarried Origin: <strong className="text-stone-200">{currentStone.origin}</strong></span>
            </span>
            {currentStone.bookmatched && (
              <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-stone-800 text-amber-300 font-mono text-[10px]">
                Bookmatch Compatible
              </span>
            )}
          </div>
        </div>

        {/* Main Display Stage */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Top Stage Bar */}
          <div className="px-6 py-4 border-b border-stone-800 bg-stone-900/90 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-xl font-serif font-medium text-stone-100">{currentStone.name}</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  {currentStone.category}
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                {currentStone.quarryLocation || currentStone.origin} • Calibrated Slab Dimension: 325 × 195 cm
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onSelectStone(currentStone)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition-colors border border-stone-700"
              >
                <Eye className="w-3.5 h-3.5 text-amber-400" />
                <span>Stone Specification</span>
              </button>
              {onOpenSampleKit && (
                <button
                  onClick={onOpenSampleKit}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold transition-all shadow-md"
                >
                  <PackageCheck className="w-3.5 h-3.5" />
                  <span>Request Sample Tile</span>
                </button>
              )}
            </div>
          </div>

          {/* VIEW: SIDE-BY-SIDE */}
          {viewMode === 'split' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-stone-800">
              
              {/* Left: Raw Slab in Atelier */}
              <div className="relative group p-6 bg-stone-950/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-stone-900 border border-stone-700 text-amber-300 text-xs font-mono">
                      <Layers className="w-3.5 h-3.5" />
                      <span>ATELIER RAW SLAB & VEIN DETAIL</span>
                    </div>
                    <span className="text-xs text-stone-400 font-mono">20mm Polished Slab</span>
                  </div>

                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-800 bg-stone-900 shadow-inner">
                    <img
                      src={currentStone.slabImage}
                      alt={`${currentStone.name} Raw Slab`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-stone-300">
                      <span className="bg-stone-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-stone-800">
                        Vein: {currentStone.veinPattern || 'Organic Metamorphic Flow'}
                      </span>
                      <span className="bg-stone-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-stone-800 font-mono text-[11px]">
                        Mohs: {currentStone.mohsHardness}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-stone-800/80">
                  <p className="text-xs text-stone-400 leading-relaxed">
                    <strong className="text-stone-200">Slab Characteristics: </strong>
                    {currentStone.description}
                  </p>
                </div>
              </div>

              {/* Right: House & Interior Reality */}
              <div className="relative group p-6 bg-stone-900/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
                      <Home className="w-3.5 h-3.5" />
                      <span>INSTALLED HOUSE & RESIDENCE REALITY</span>
                    </div>
                    <span className="text-xs text-amber-200/80 font-mono">{currentStone.houseLocation}</span>
                  </div>

                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-800 bg-stone-900 shadow-inner">
                    <img
                      src={currentStone.interiorImage}
                      alt={`${currentStone.name} House Installation`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="absolute bottom-3 left-3 right-3 text-xs text-stone-200">
                      <div className="bg-stone-950/85 backdrop-blur-sm p-2.5 rounded-lg border border-stone-800">
                        <p className="font-semibold text-amber-200 text-xs">{currentStone.houseRoomType}</p>
                        <p className="text-[11px] text-stone-300 mt-0.5">{currentStone.houseDescription}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-stone-800/80">
                  <p className="text-xs text-stone-400 leading-relaxed">
                    <strong className="text-stone-200">Architectural Note: </strong>
                    {currentStone.architecturalNotes}
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* VIEW: INTERACTIVE SLIDER */}
          {viewMode === 'slider' && (
            <div className="p-6">
              <div className="mb-3 flex items-center justify-between text-xs text-stone-400">
                <span className="flex items-center gap-1.5 text-amber-300 font-mono">
                  <Layers className="w-3.5 h-3.5" />
                  <span>LEFT: Raw Atelier Slab ({currentStone.name})</span>
                </span>
                <span className="text-stone-500 font-mono text-[11px]">← Drag slider across →</span>
                <span className="flex items-center gap-1.5 text-amber-300 font-mono">
                  <Home className="w-3.5 h-3.5" />
                  <span>RIGHT: {currentStone.houseRoomType.split('—')[0]}</span>
                </span>
              </div>

              <div 
                className="relative aspect-[16/9] max-h-[540px] rounded-xl overflow-hidden select-none cursor-ew-resize border border-stone-700"
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
                onMouseMove={handleSliderMove}
                onTouchStart={() => setIsDragging(true)}
                onTouchEnd={() => setIsDragging(false)}
                onTouchMove={handleSliderMove}
                onClick={handleSliderMove}
              >
                {/* Background Image: House Interior */}
                <img
                  src={currentStone.interiorImage}
                  alt={`${currentStone.name} House Interior`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Foreground Clipped Image: Raw Slab */}
                <div 
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={currentStone.slabImage}
                    alt={`${currentStone.name} Raw Slab`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <div className="absolute inset-0 bg-stone-950/20" />
                  <div className="absolute top-4 left-4 bg-stone-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-800 text-xs font-mono text-amber-300">
                    Raw Calibrated Slab ({currentStone.origin})
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-800 text-xs font-mono text-stone-200">
                  Installed in Residence ({currentStone.houseLocation})
                </div>

                {/* Vertical Divider Line */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)] pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-xl border-2 border-stone-950">
                    <Sliders className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-stone-950 border border-stone-800 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-stone-300">
                  <span className="font-semibold text-amber-200">{currentStone.houseRoomType}: </span>
                  {currentStone.houseDescription}
                </div>
                <div className="text-xs text-stone-400 font-mono">
                  Vein Pattern: <span className="text-stone-200">{currentStone.veinPattern || 'Continuous Natural Flow'}</span>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: SLAB ONLY */}
          {viewMode === 'slab' && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-800 bg-stone-950">
                <img
                  src={currentStone.slabImage}
                  alt={`${currentStone.name} Raw Slab Full`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-stone-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-700 text-xs font-mono text-amber-300">
                  Atelier Slab Yard Stock #AR-{currentStone.id.slice(0, 4).toUpperCase()} • {currentStone.origin}
                </div>
              </div>
              <div className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-stone-200 uppercase tracking-wider font-mono">Slab Matrix Specs</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Material Type</span>
                      <span className="text-amber-300 font-semibold">{currentStone.materialType}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Quarry Extraction</span>
                      <span className="text-stone-200">{currentStone.origin}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Absorption Rating</span>
                      <span className="text-stone-200">{currentStone.absorptionRate}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Mohs Hardness</span>
                      <span className="text-stone-200">{currentStone.mohsHardness}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Available Finishes</span>
                      <span className="text-stone-200">{currentStone.finishes.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-stone-950 rounded-xl border border-stone-800">
                  <div className="text-xs font-semibold text-amber-200 mb-1">Bookmatching Capability</div>
                  <p className="text-[11px] text-stone-400 leading-normal">
                    {currentStone.bookmatched 
                      ? 'Sequentially sliced from single quarry block for mirrored butterfly symmetry across walls and islands.'
                      : 'Consistent monolithic grain ideal for continuous unbroken architectural planes.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: HOUSE ONLY */}
          {viewMode === 'house' && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-800 bg-stone-950">
                <img
                  src={currentStone.interiorImage}
                  alt={`${currentStone.name} House Interior Full`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-stone-950/85 backdrop-blur-md p-3 rounded-lg border border-stone-700 text-xs text-stone-200">
                  <p className="font-semibold text-amber-200">{currentStone.houseRoomType}</p>
                  <p className="text-[11px] text-stone-300 mt-0.5">{currentStone.houseDescription}</p>
                </div>
              </div>
              <div className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-stone-200 uppercase tracking-wider font-mono">Residence Profile</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Location</span>
                      <span className="text-stone-200">{currentStone.houseLocation}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Application</span>
                      <span className="text-amber-300 font-semibold">{currentStone.applications[0]}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400">Stone Finish</span>
                      <span className="text-stone-200">{currentStone.finishes[0]}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-stone-950 rounded-xl border border-stone-800">
                  <p className="text-xs text-stone-300 italic leading-relaxed">
                    "{currentStone.architecturalNotes}"
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Footprint */}
          <div className="px-6 py-4 bg-stone-950 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>100% Natural Quarry Sourced</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>High-Tolerance Diamond Wire Calibration</span>
              </span>
            </div>
            
            <button
              onClick={() => onSelectStone(currentStone)}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold"
            >
              <span>Explore full specs and gallery for {currentStone.name}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
