import React, { useState } from 'react';
import { X, Sparkles, Box, ArrowRight, ShieldCheck, Layers, Ruler, Droplets, MapPin, ZoomIn, Check, Home, Info, Compass, Sliders, ChevronRight } from 'lucide-react';
import { GraniteProduct, FinishType } from '../types';

interface GraniteDetailModalProps {
  granite: GraniteProduct | null;
  onClose: () => void;
  onRequestQuote: (graniteName: string) => void;
  onToggleSample: (graniteId: string) => void;
  isSampleSelected: boolean;
}

export const GraniteDetailModal: React.FC<GraniteDetailModalProps> = ({
  granite,
  onClose,
  onRequestQuote,
  onToggleSample,
  isSampleSelected
}) => {
  if (!granite) return null;

  // Default to 'interior' so the user sees the house using that marble upon opening
  const [activeTab, setActiveTab] = useState<'interior' | 'slab' | 'slider' | 'macro'>('interior');
  const [selectedFinish, setSelectedFinish] = useState<FinishType>(granite.finishes[0]);
  const [isZoomed, setIsZoomed] = useState(false);
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [activeGalleryImg, setActiveGalleryImg] = useState<string>(granite.interiorImage);

  const displayImages = {
    slab: granite.slabImage || granite.mainImage,
    macro: granite.macroImage || granite.mainImage,
    interior: activeGalleryImg || granite.interiorImage || granite.mainImage,
  };

  const handleSliderDrag = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((clientX - container.left) / container.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, position)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/90 backdrop-blur-xl animate-fadeIn overflow-y-auto">
      <div
        id="granite-product-modal"
        className="bg-stone-900 border border-stone-800 rounded-2xl max-w-6xl w-full my-auto overflow-hidden shadow-2xl relative flex flex-col max-h-[92vh]"
      >
        {/* Header Close Button */}
        <button
          id="close-granite-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-stone-400 hover:text-white bg-stone-950/80 hover:bg-stone-800 border border-stone-700 rounded-full transition-colors"
          aria-label="Close Product View"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Container */}
        <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12 flex-1">
          
          {/* Left Column: Visual Gallery & House Installation Viewer */}
          <div className="lg:col-span-7 bg-stone-950 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-800">
            
            <div>
              {/* Prominent Residence Banner when opened */}
              <div className="flex items-center justify-between gap-2 mb-3 bg-amber-500/10 border border-amber-500/30 px-3.5 py-2 rounded-xl text-xs text-amber-200">
                <div className="flex items-center gap-2">
                  <Home className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-medium">
                    Installed In: <strong className="text-amber-100">{granite.houseLocation}</strong>
                  </span>
                </div>
                <span className="text-[11px] font-mono text-amber-300/80 hidden sm:inline">
                  {granite.materialType} Project
                </span>
              </div>

              {/* View Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex flex-wrap items-center gap-1.5 bg-stone-900 p-1 rounded-xl border border-stone-800">
                  <button
                    onClick={() => { setActiveTab('interior'); setIsZoomed(false); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider rounded-lg transition-colors font-medium ${
                      activeTab === 'interior' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>House Residence</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('slab'); setIsZoomed(false); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider rounded-lg transition-colors font-medium ${
                      activeTab === 'slab' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Raw Sliced Slab</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('slider'); setIsZoomed(false); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider rounded-lg transition-colors font-medium ${
                      activeTab === 'slider' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Slab ↔ House Slider</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('macro'); setIsZoomed(false); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider rounded-lg transition-colors font-medium ${
                      activeTab === 'macro' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>1:1 Macro</span>
                  </button>
                </div>

                {activeTab !== 'slider' && (
                  <button
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="text-xs uppercase tracking-wider text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors font-mono"
                    title="Toggle High-Definition Magnification"
                  >
                    <ZoomIn className="w-4 h-4" />
                    <span className="hidden sm:inline">{isZoomed ? 'Reset' : 'Magnify'}</span>
                  </button>
                )}
              </div>

              {/* Main Stage Image or Interactive Slider */}
              {activeTab === 'slider' ? (
                <div 
                  className="relative rounded-xl overflow-hidden border border-stone-800 aspect-[4/3] bg-stone-900 select-none cursor-ew-resize group"
                  onMouseMove={handleSliderDrag}
                  onTouchMove={handleSliderDrag}
                  onClick={handleSliderDrag}
                >
                  {/* Under layer: Installed House */}
                  <img
                    src={granite.interiorImage}
                    alt={`${granite.name} house installation`}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-stone-950/85 backdrop-blur-md rounded border border-stone-700 text-[10px] text-amber-300 font-mono z-10">
                    House Residence
                  </div>

                  {/* Over layer: Raw Marble Slab */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
                  >
                    <img
                      src={granite.slabImage}
                      alt={`${granite.name} raw slab`}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-stone-950/85 backdrop-blur-md rounded border border-stone-700 text-[10px] text-amber-300 font-mono z-10">
                      Raw Quarried Slab
                    </div>
                  </div>

                  {/* Divider Line & Handle */}
                  <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-xl z-20 pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-stone-950 border-2 border-amber-400 flex items-center justify-center text-amber-400 shadow-2xl">
                      <Sliders className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-stone-800 aspect-[4/3] bg-stone-900 group cursor-crosshair">
                  <img
                    src={displayImages[activeTab]}
                    alt={`${granite.name} natural stone ${activeTab}`}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isZoomed ? 'scale-150 origin-center' : 'scale-100'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Origin Badge */}
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-stone-950/85 backdrop-blur-md rounded-lg border border-stone-700 text-xs text-amber-300 flex items-center gap-1.5 z-10">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Quarried: {granite.origin}</span>
                  </div>

                  {/* House Description Overlay when in interior view */}
                  {activeTab === 'interior' && (
                    <div className="absolute top-3 left-3 right-3 bg-stone-950/90 backdrop-blur-md p-3.5 rounded-xl border border-amber-500/30 text-xs text-stone-200 z-10">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-amber-200">{granite.houseRoomType}</p>
                        <span className="text-[10px] text-amber-400 font-mono">{granite.houseLocation}</span>
                      </div>
                      <p className="text-[11px] text-stone-300 leading-relaxed">{granite.houseDescription}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Gallery Thumbnails of the House & Slab */}
              <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider shrink-0 mr-1">Views:</span>
                
                {/* Interior Main */}
                <button
                  onClick={() => { setActiveTab('interior'); setActiveGalleryImg(granite.interiorImage); }}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden border shrink-0 transition-all ${
                    activeTab === 'interior' && activeGalleryImg === granite.interiorImage
                      ? 'border-amber-400 ring-2 ring-amber-400/40'
                      : 'border-stone-800 opacity-70 hover:opacity-100'
                  }`}
                  title="House Installation Primary View"
                >
                  <img src={granite.interiorImage} alt="House" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-0 inset-x-0 bg-stone-950/80 text-[8px] text-center text-stone-300 font-mono">House</span>
                </button>

                {/* Additional gallery images */}
                {granite.galleryImages?.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setActiveTab('interior'); setActiveGalleryImg(imgUrl); }}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden border shrink-0 transition-all ${
                      activeTab === 'interior' && activeGalleryImg === imgUrl
                        ? 'border-amber-400 ring-2 ring-amber-400/40'
                        : 'border-stone-800 opacity-70 hover:opacity-100'
                    }`}
                    title={`House Angle ${idx + 1}`}
                  >
                    <img src={imgUrl} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className="absolute bottom-0 inset-x-0 bg-stone-950/80 text-[8px] text-center text-stone-300 font-mono">View {idx + 1}</span>
                  </button>
                ))}

                {/* Slab Thumbnail */}
                <button
                  onClick={() => { setActiveTab('slab'); }}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden border shrink-0 transition-all ${
                    activeTab === 'slab'
                      ? 'border-amber-400 ring-2 ring-amber-400/40'
                      : 'border-stone-800 opacity-70 hover:opacity-100'
                  }`}
                  title="Raw Marble Slab Texture"
                >
                  <img src={granite.slabImage} alt="Raw Slab" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-0 inset-x-0 bg-stone-950/80 text-[8px] text-center text-stone-300 font-mono">Slab</span>
                </button>
              </div>

            </div>

            {/* Color Swatches Extracted from Geological Matrix */}
            <div className="mt-5 pt-4 border-t border-stone-800 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-stone-400 font-mono">Mineral Matrix Palette:</span>
              <div className="flex items-center gap-2">
                {granite.paletteColors.map((col, idx) => (
                  <span
                    key={idx}
                    className="w-5 h-5 rounded-full border border-stone-600 shadow-inner"
                    style={{ backgroundColor: col }}
                    title={`Matrix Tone ${col}`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: House Story, Specifications & Enquiry Actions */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-stone-900">
            
            <div>
              {/* Category & Status */}
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs uppercase font-bold tracking-wider ${
                  granite.materialType === 'Marble'
                    ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                    : granite.materialType === 'Quartzite'
                    ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                    : 'bg-stone-800 text-stone-300 border border-stone-700'
                }`}>
                  {granite.materialType} • {granite.category}
                </span>

                {granite.bookmatched && (
                  <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30 rounded font-mono">
                    Bookmatch Ready
                  </span>
                )}
              </div>

              {/* Title & Color */}
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-100 mb-1 font-normal">
                {granite.name}
              </h2>
              <p className="text-xs text-stone-400 mb-4 font-mono">
                {granite.quarryLocation || granite.origin}
              </p>

              {/* Description */}
              <p className="text-xs text-stone-300 font-light leading-relaxed mb-5">
                {granite.description}
              </p>

              {/* House Residence Architectural Spec Box */}
              <div className="bg-stone-950/80 border border-amber-500/30 p-4 rounded-xl mb-5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300 font-mono uppercase tracking-wider">
                  <Home className="w-3.5 h-3.5" />
                  <span>Real Residence Application</span>
                </div>
                <p className="text-xs font-medium text-stone-200">
                  {granite.houseRoomType}
                </p>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  {granite.houseDescription}
                </p>
              </div>

              {/* Surface Finish Selector */}
              <div className="mb-5">
                <label className="text-[11px] uppercase tracking-wider text-stone-400 block mb-2 font-mono">
                  Available Atelier Finishes:
                </label>
                <div className="flex flex-wrap gap-2">
                  {granite.finishes.map((finish) => (
                    <button
                      key={finish}
                      onClick={() => setSelectedFinish(finish)}
                      className={`px-3 py-1.5 text-xs uppercase tracking-wider rounded-lg transition-all border ${
                        selectedFinish === finish
                          ? 'border-amber-400 text-amber-300 bg-amber-500/10 font-semibold'
                          : 'border-stone-800 text-stone-400 hover:border-stone-700 hover:text-white bg-stone-950'
                      }`}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>

              {/* Architectural Technical Specification Grid */}
              <div className="bg-stone-950 border border-stone-800 p-4 rounded-xl space-y-2.5 text-xs mb-5">
                <div className="flex items-center justify-between border-b border-stone-800/80 pb-2">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    Thickness:
                  </span>
                  <span className="text-stone-200 font-medium">{granite.thickness.join(', ')}</span>
                </div>

                <div className="flex items-center justify-between border-b border-stone-800/80 pb-2">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Ruler className="w-3.5 h-3.5 text-amber-400" />
                    Slab Dimensions:
                  </span>
                  <span className="text-stone-200 font-medium">{granite.availableSizes[0]}</span>
                </div>

                <div className="flex items-center justify-between border-b border-stone-800/80 pb-2">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-amber-400" />
                    Water Absorption:
                  </span>
                  <span className="text-stone-200 font-medium">{granite.absorptionRate}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    Mohs Hardness:
                  </span>
                  <span className="text-stone-200 font-medium">{granite.mohsHardness}</span>
                </div>
              </div>

              {/* Recommended Applications */}
              <div className="mb-5">
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block mb-2 font-mono">
                  Ideal Architectural Applications:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {granite.applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-stone-950 text-stone-300 text-[11px] rounded-md border border-stone-800"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-3 border-t border-stone-800">
              <button
                id="modal-request-quote-btn"
                onClick={() => {
                  onClose();
                  onRequestQuote(granite.name);
                }}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs uppercase tracking-[0.2em] font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40"
              >
                <span>Request Project Quote for {granite.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="modal-toggle-sample-btn"
                onClick={() => onToggleSample(granite.id)}
                className={`w-full py-3 text-xs uppercase tracking-wider rounded-xl transition-colors border flex items-center justify-center gap-2 font-medium ${
                  isSampleSelected
                    ? 'border-amber-400 text-stone-950 bg-amber-400 font-semibold'
                    : 'border-stone-700 text-stone-200 hover:border-amber-500 hover:bg-stone-800'
                }`}
              >
                {isSampleSelected ? (
                  <>
                    <Check className="w-4 h-4 text-stone-950" />
                    <span>Sample Added in Your Atelier Box</span>
                  </>
                ) : (
                  <>
                    <Box className="w-4 h-4 text-amber-400" />
                    <span>Request Physical Sample Tile</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

