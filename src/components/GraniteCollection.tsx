import React, { useState, useMemo } from 'react';
import { Search, ArrowUpRight, Box, Check, Sparkles, SlidersHorizontal, Eye, Layers, Home, Info } from 'lucide-react';
import { GRANITES_DATA } from '../data/granites';
import { GraniteCategory, GraniteProduct, FinishType } from '../types';
import { GraniteDetailModal } from './GraniteDetailModal';

interface GraniteCollectionProps {
  onOpenEnquiry: (graniteName?: string) => void;
  selectedSamples: string[];
  onToggleSample: (graniteId: string) => void;
}

export const GraniteCollection: React.FC<GraniteCollectionProps> = ({
  onOpenEnquiry,
  selectedSamples,
  onToggleSample,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GraniteCategory>('All');
  const [selectedFinishFilter, setSelectedFinishFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalGranite, setActiveModalGranite] = useState<GraniteProduct | null>(null);
  const [cardViewModes, setCardViewModes] = useState<{ [key: string]: 'slab' | 'house' }>({});

  const categories: GraniteCategory[] = [
    'All',
    'Italian & Exotic Marble',
    'Architectural Granite',
    'Translucent Quartzite',
    'Dark & Black',
    'White & Light',
  ];

  const finishFilters = ['All', 'Polished', 'Honed', 'Leathered', 'Flamed', 'Brushed'];

  const toggleCardMode = (id: string, mode: 'slab' | 'house', e: React.MouseEvent) => {
    e.stopPropagation();
    setCardViewModes(prev => ({ ...prev, [id]: mode }));
  };

  const filteredGranites = useMemo(() => {
    return GRANITES_DATA.filter((granite) => {
      const matchCategory =
        selectedCategory === 'All' ||
        granite.category === selectedCategory ||
        (selectedCategory === 'Italian & Exotic Marble' && granite.materialType === 'Marble') ||
        (selectedCategory === 'Architectural Granite' && granite.materialType === 'Granite') ||
        (selectedCategory === 'Translucent Quartzite' && granite.materialType === 'Quartzite');

      const matchFinish = selectedFinishFilter === 'All' || granite.finishes.includes(selectedFinishFilter as FinishType);
      const matchSearch =
        granite.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        granite.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
        granite.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        granite.materialType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        granite.houseRoomType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        granite.applications.some((app) => app.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchFinish && matchSearch;
    });
  }, [selectedCategory, selectedFinishFilter, searchQuery]);

  return (
    <section id="granites" className="py-24 bg-stone-950 text-stone-100 relative border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs uppercase tracking-[0.25em] font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Slabs & Stone Atelier</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-100 tracking-tight uppercase font-light mb-4">
            Marble, Granite & Quartzite Collection
          </h2>

          <p className="text-stone-300 font-sans text-base sm:text-lg font-light leading-relaxed">
            Direct quarry-sourced jumbo slabs with authentic mineral veining. Hover or toggle each card to preview the raw slab alongside its installed house residence.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-12 space-y-6">
          
          {/* Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none gap-2">
            {categories.map((category) => (
              <button
                key={category}
                id={`cat-btn-${category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs uppercase tracking-wider rounded-xl transition-all duration-300 whitespace-nowrap border ${
                  selectedCategory === category
                    ? 'bg-amber-500 text-stone-950 border-amber-400 font-semibold shadow-lg shadow-amber-950/50'
                    : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-700 hover:text-stone-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search and Secondary Finish Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-800">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="granite-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search marble, granite, kitchen island..."
                className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Finish Selector */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end overflow-x-auto">
              <span className="text-[11px] uppercase tracking-wider text-stone-400 flex items-center gap-1 shrink-0 font-mono">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                <span>Finish:</span>
              </span>
              <div className="flex items-center gap-1.5">
                {finishFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setSelectedFinishFilter(f)}
                    className={`px-3 py-1 text-xs uppercase tracking-wider rounded-lg transition-colors ${
                      selectedFinishFilter === f
                        ? 'bg-stone-800 text-amber-300 font-medium border border-amber-500/30'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stone Cards Grid */}
        {filteredGranites.length === 0 ? (
          <div className="text-center py-20 bg-stone-900 rounded-2xl border border-stone-800">
            <p className="text-base text-stone-400 font-light mb-3">No natural stones match your current search criteria.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSelectedFinishFilter('All'); setSearchQuery(''); }}
              className="text-xs uppercase tracking-widest text-amber-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGranites.map((stone) => {
              const isSample = selectedSamples.includes(stone.id);

              return (
                <div
                  key={stone.id}
                  id={`granite-card-${stone.id}`}
                  className="group bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-500/60 transition-all duration-500 hover:shadow-2xl shadow-stone-950 relative"
                >
                  {/* Pure Marble / Natural Stone Slab Photo */}
                  <div 
                    className="relative aspect-[16/11] overflow-hidden bg-stone-950 cursor-pointer"
                    onClick={() => setActiveModalGranite(stone)}
                  >
                    <img
                      src={stone.slabImage}
                      alt={`${stone.name} pure natural marble / granite slab texture`}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                      <span className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest rounded-lg backdrop-blur-md border ${
                        stone.materialType === 'Marble'
                          ? 'bg-amber-950/85 text-amber-200 border-amber-500/40'
                          : stone.materialType === 'Quartzite'
                          ? 'bg-cyan-950/85 text-cyan-200 border-cyan-500/40'
                          : 'bg-stone-900/85 text-stone-200 border-stone-700'
                      }`}>
                        {stone.materialType} • {stone.category}
                      </span>
                      {stone.bookmatched && (
                        <span className="px-2 py-0.5 text-[9px] uppercase tracking-widest font-mono bg-stone-950/80 text-amber-300 border border-amber-500/30 rounded">
                          Bookmatch
                        </span>
                      )}
                    </div>

                    {/* Bottom Preview Pill on Marble Photo */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-stone-950/90 backdrop-blur-md rounded-lg border border-stone-800 text-[11px] text-stone-300">
                        <Layers className="w-3.5 h-3.5 text-amber-400" />
                        <span className="font-mono text-amber-200 font-medium">Raw Sourced Slab</span>
                      </div>

                      <span className="px-2.5 py-1 bg-amber-500/15 border border-amber-500/30 backdrop-blur-sm rounded-lg text-[10px] text-amber-300 font-mono flex items-center gap-1">
                        <Home className="w-3 h-3" />
                        <span>Click to see in house</span>
                      </span>
                    </div>

                    {/* Quick View Button on Center Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <span className="px-4 py-2 bg-stone-950/95 backdrop-blur-md border border-amber-500/60 text-stone-100 text-xs font-semibold uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-2xl">
                        <Home className="w-4 h-4 text-amber-400" />
                        <span>Open House View & Specs</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content Area */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-1">
                        <h3
                          onClick={() => setActiveModalGranite(stone)}
                          className="font-serif text-2xl text-stone-100 group-hover:text-amber-200 transition-colors cursor-pointer"
                        >
                          {stone.name}
                        </h3>
                      </div>

                      <p className="text-xs text-amber-300/90 font-mono mb-2.5">
                        {stone.origin}
                      </p>

                      {/* House Residence Preview Banner */}
                      <div 
                        onClick={() => setActiveModalGranite(stone)}
                        className="p-3 bg-stone-950/70 hover:bg-stone-950 rounded-xl border border-stone-800 hover:border-amber-500/40 mb-4 cursor-pointer transition-colors group/residence"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-semibold text-amber-200 flex items-center gap-1.5">
                            <Home className="w-3.5 h-3.5 text-amber-400" />
                            <span>House Installation:</span>
                          </span>
                          <span className="text-[10px] text-stone-400 font-mono">{stone.houseLocation.split(',')[0]}</span>
                        </div>
                        <p className="text-[11px] text-stone-300 group-hover/residence:text-stone-200 line-clamp-2 leading-relaxed">
                          {stone.houseRoomType} — {stone.houseDescription}
                        </p>
                      </div>

                      {/* Finishes Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {stone.finishes.map((f) => (
                          <span
                            key={f}
                            className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-stone-800 text-stone-300 border border-stone-700/60 rounded"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
                      <button
                        onClick={() => setActiveModalGranite(stone)}
                        className="text-xs uppercase tracking-wider text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1.5 group/btn"
                      >
                        <Home className="w-3.5 h-3.5 text-amber-400" />
                        <span>See In House & Specs</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      <button
                        onClick={() => onToggleSample(stone.id)}
                        className={`px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium ${
                          isSample
                            ? 'border-amber-400 text-stone-950 bg-amber-400 shadow-sm font-semibold'
                            : 'border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white bg-stone-800'
                        }`}
                        title={isSample ? 'Sample in your box' : 'Add sample tile'}
                      >
                        {isSample ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-stone-950" />
                            <span>In Box</span>
                          </>
                        ) : (
                          <>
                            <Box className="w-3.5 h-3.5 text-amber-400" />
                            <span>+ Sample</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Granite / Marble Detail Modal */}
      {activeModalGranite && (
        <GraniteDetailModal
          granite={activeModalGranite}
          onClose={() => setActiveModalGranite(null)}
          onRequestQuote={(name) => onOpenEnquiry(name)}
          onToggleSample={onToggleSample}
          isSampleSelected={selectedSamples.includes(activeModalGranite.id)}
        />
      )}
    </section>
  );
};
