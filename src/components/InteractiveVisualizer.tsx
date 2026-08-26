import React, { useState } from 'react';
import { Sparkles, Sun, Moon, Eye, Layers, ArrowRight, Box, Home } from 'lucide-react';
import { GRANITES_DATA } from '../data/granites';

interface InteractiveVisualizerProps {
  onOpenEnquiry: (graniteName?: string) => void;
  onToggleSample: (graniteId: string) => void;
  selectedSamples: string[];
}

export const InteractiveVisualizer: React.FC<InteractiveVisualizerProps> = ({
  onOpenEnquiry,
  onToggleSample,
  selectedSamples,
}) => {
  const roomTypes = [
    {
      id: 'kitchen',
      name: 'Culinary Waterfall Island',
      aspect: 'Kitchen Island',
      baseBg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 'bathroom',
      name: 'Bookmatched Master Spa & Bath',
      aspect: 'Master Spa',
      baseBg: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 'living',
      name: 'Monolithic Fireplace & Great Room',
      aspect: 'Fireplace Wall',
      baseBg: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
    },
  ];

  // Pick diverse selection of marbles and granites
  const visualizerGranites = GRANITES_DATA.slice(0, 8);

  const [selectedRoom, setSelectedRoom] = useState(roomTypes[0]);
  const [selectedGranite, setSelectedGranite] = useState(visualizerGranites[0]);
  const [lighting, setLighting] = useState<'daylight' | 'evening' | 'spotlight'>('daylight');
  const [finish, setFinish] = useState<'Polished' | 'Leathered'>('Polished');

  const isSampleSelected = selectedSamples.includes(selectedGranite.id);

  return (
    <section id="visualizer" className="py-24 bg-stone-950 text-stone-100 relative border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs uppercase tracking-[0.25em] font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Stone & Residence Studio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-100 tracking-tight uppercase font-light mb-4">
            Marble & Stone Space Visualizer
          </h2>

          <p className="text-stone-300 font-sans text-base sm:text-lg font-light leading-relaxed">
            Pair authentic marble and granite slabs with luxury home spaces. Switch between architectural lighting modes and tactile surface finishes.
          </p>
        </div>

        {/* Studio Workspace Container */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Main Visual Stage (Left 8 Cols) */}
            <div className="lg:col-span-8 relative min-h-[420px] sm:min-h-[540px] bg-stone-950 overflow-hidden flex items-center justify-center group">
              
              {/* Room Image with stone texture blending */}
              <img
                src={selectedGranite.interiorImage || selectedRoom.baseBg}
                alt={`${selectedGranite.name} visualized in ${selectedRoom.name}`}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  lighting === 'evening'
                    ? 'brightness-90 contrast-110 sepia-[0.15]'
                    : lighting === 'spotlight'
                    ? 'brightness-95 contrast-125 saturate-110'
                    : 'brightness-100 contrast-100'
                }`}
                referrerPolicy="no-referrer"
              />

              {/* Atmospheric Lighting Overlay */}
              <div
                className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${
                  lighting === 'evening'
                    ? 'bg-amber-950/20 mix-blend-multiply'
                    : lighting === 'spotlight'
                    ? 'bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/40'
                    : 'bg-transparent'
                }`}
              />

              {/* Slab Inset Callout */}
              <div className="absolute top-4 left-4 flex items-center gap-3 bg-stone-950/85 backdrop-blur-md p-2.5 rounded-xl border border-stone-700 shadow-xl">
                <img
                  src={selectedGranite.slabImage || selectedGranite.mainImage}
                  alt={selectedGranite.name}
                  className="w-12 h-12 rounded-lg object-cover border border-stone-600"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 font-mono">
                      {selectedGranite.materialType}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">• {selectedGranite.origin.split(',')[0]}</span>
                  </div>
                  <span className="font-serif text-sm text-stone-100 font-medium">
                    {selectedGranite.name}
                  </span>
                </div>
              </div>

              {/* In Residence Room Badge */}
              <div className="absolute top-4 right-4 bg-stone-950/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-stone-700 text-xs font-mono text-stone-200">
                <span className="text-amber-300 font-medium">In Residence: </span>
                <span>{selectedGranite.houseLocation}</span>
              </div>

              {/* Bottom Ambient Controller Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 bg-stone-950/90 backdrop-blur-md p-3.5 rounded-xl border border-stone-700 text-xs">
                
                {/* Lighting Switcher */}
                <div className="flex items-center gap-2">
                  <span className="text-stone-400 text-[11px] uppercase tracking-wider font-mono">Lighting:</span>
                  <button
                    onClick={() => setLighting('daylight')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                      lighting === 'daylight' ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-300 hover:text-white bg-stone-900'
                    }`}
                  >
                    <Sun className="w-3 h-3" />
                    <span>Daylight</span>
                  </button>
                  <button
                    onClick={() => setLighting('evening')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                      lighting === 'evening' ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-300 hover:text-white bg-stone-900'
                    }`}
                  >
                    <Moon className="w-3 h-3" />
                    <span>Warm Glow</span>
                  </button>
                </div>

                {/* Finish Switcher */}
                <div className="flex items-center gap-2">
                  <span className="text-stone-400 text-[11px] uppercase tracking-wider font-mono">Surface Finish:</span>
                  <button
                    onClick={() => setFinish('Polished')}
                    className={`px-3 py-1 rounded-lg text-xs transition-all ${
                      finish === 'Polished' ? 'bg-stone-800 text-amber-300 border border-amber-500/40 font-medium' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Polished Gloss
                  </button>
                  <button
                    onClick={() => setFinish('Leathered')}
                    className={`px-3 py-1 rounded-lg text-xs transition-all ${
                      finish === 'Leathered' ? 'bg-stone-800 text-amber-300 border border-amber-500/40 font-medium' : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Velvet Matte
                  </button>
                </div>

              </div>

            </div>

            {/* Selector Sidebar (Right 4 Cols) */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-stone-800 bg-stone-900">
              
              <div className="space-y-6">
                
                {/* 1. Room Scene Selection */}
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-stone-400 block mb-2 font-mono font-medium">
                    1. Select Architectural Space:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {roomTypes.map((room) => (
                      <button
                        key={room.id}
                        onClick={() => setSelectedRoom(room)}
                        className={`p-2 rounded-xl border text-center text-xs transition-all ${
                          selectedRoom.id === room.id
                            ? 'border-amber-400 text-amber-300 bg-amber-500/10 font-semibold'
                            : 'border-stone-800 text-stone-400 hover:border-stone-700 hover:text-white bg-stone-950'
                        }`}
                      >
                        {room.aspect}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Stone Swatch Selection */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] uppercase tracking-wider text-stone-400 font-mono font-medium">
                      2. Select Marble or Granite:
                    </label>
                    <span className="text-[11px] text-amber-300 font-mono">{selectedGranite.materialType}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                    {visualizerGranites.map((stone) => (
                      <button
                        key={stone.id}
                        onClick={() => setSelectedGranite(stone)}
                        className={`p-2 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                          selectedGranite.id === stone.id
                            ? 'border-amber-400 bg-stone-950 ring-1 ring-amber-400 shadow-md'
                            : 'border-stone-800 bg-stone-950/70 hover:border-stone-700 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={stone.slabImage || stone.mainImage}
                          alt={stone.name}
                          className="w-8 h-8 object-cover rounded-md flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="overflow-hidden">
                          <span className="text-xs text-stone-100 font-medium truncate block">
                            {stone.name.split(' ')[0]}
                          </span>
                          <span className="text-[10px] text-stone-400 block font-mono">
                            {stone.materialType}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stone Technical Snapshot */}
                <div className="p-3.5 bg-stone-950 border border-stone-800 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center justify-between text-stone-400">
                    <span>Hardness / Density:</span>
                    <span className="text-stone-200 font-medium">{selectedGranite.mohsHardness} Mohs • {selectedGranite.density}</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-400">
                    <span>Vein Pattern:</span>
                    <span className="text-stone-200 font-medium">{selectedGranite.veinPattern || 'Continuous Natural Flow'}</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-400">
                    <span>In Residence:</span>
                    <span className="text-amber-300 truncate max-w-[150px] font-medium">{selectedGranite.houseRoomType.split('—')[0]}</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-6 border-t border-stone-800 mt-6">
                <button
                  onClick={() => onOpenEnquiry(`Specification for ${selectedGranite.name} in ${selectedRoom.name}`)}
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-950/50"
                >
                  <span>Request Quote for this Stone</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onToggleSample(selectedGranite.id)}
                  className={`w-full py-2.5 text-xs uppercase tracking-wider rounded-xl transition-colors border flex items-center justify-center gap-2 font-medium ${
                    isSampleSelected
                      ? 'border-amber-400 text-stone-950 bg-amber-400 font-semibold'
                      : 'border-stone-700 text-stone-200 hover:border-amber-500 hover:bg-stone-800'
                  }`}
                >
                  <Box className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isSampleSelected ? 'Sample in Your Kit' : '+ Add Swatch to Sample Box'}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
