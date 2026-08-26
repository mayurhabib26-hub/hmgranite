import React, { useState } from 'react';
import { X, Box, Trash2, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { GRANITES_DATA } from '../data/granites';

interface SampleKitDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSamples: string[];
  onRemoveSample: (id: string) => void;
  onClearSamples: () => void;
}

export const SampleKitDrawer: React.FC<SampleKitDrawerProps> = ({
  isOpen,
  onClose,
  selectedSamples,
  onRemoveSample,
  onClearSamples,
}) => {
  if (!isOpen) return null;

  const sampleProducts = GRANITES_DATA.filter((g) => selectedSamples.includes(g.id));
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    firmOrName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#121316] border-l border-white/10 w-full max-w-xl h-full flex flex-col justify-between overflow-y-auto shadow-2xl relative">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0e0f11]">
          <div className="flex items-center gap-2.5">
            <Box className="w-5 h-5 text-[#c5a880]" />
            <div>
              <h3 className="font-serif text-xl text-[#f7f5f0]">Atelier Stone Sample Box</h3>
              <span className="text-xs text-[#a39f97] font-sans">
                {sampleProducts.length} of 4 Curated Swatches
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#a39f97] hover:text-white bg-white/5 rounded-full"
            aria-label="Close Sample Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {submitted ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#c5a880]/20 border border-[#c5a880] flex items-center justify-center mx-auto text-[#c5a880]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl text-[#f7f5f0]">Sample Presentation Box Dispatched</h4>
              <p className="text-xs text-[#bfbbb2] max-w-sm mx-auto leading-relaxed font-light">
                Thank you, {formData.name}. Our stone atelier concierge has received your request. Your 10x10cm polished and leathered stone swatches will be prepared in our heavy presentation box and dispatched to {formData.city || 'your studio'}.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClearSamples();
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#c5a880] text-black text-xs font-semibold uppercase tracking-wider rounded-sm"
                >
                  Return to Atelier
                </button>
              </div>
            </div>
          ) : sampleProducts.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <Box className="w-12 h-12 text-[#6e6b66] mx-auto stroke-1" />
              <h4 className="font-serif text-xl text-[#f7f5f0]">Your Sample Kit is Empty</h4>
              <p className="text-xs text-[#a39f97] max-w-xs mx-auto font-light leading-relaxed">
                Browse our granite catalogue and click "+ Sample" on any stone variety to curate your complimentary physical presentation box.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#c5a880] text-black text-xs font-semibold uppercase tracking-widest rounded-sm"
              >
                Browse Granites
              </button>
            </div>
          ) : (
            <>
              {/* Selected Stones List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#a39f97]">
                  <span>Selected Granite Swatches (10x10cm calibrated):</span>
                  <button onClick={onClearSamples} className="text-[#c5a880] hover:underline">
                    Clear All
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sampleProducts.map((granite) => (
                    <div
                      key={granite.id}
                      className="p-3 bg-[#16181b] border border-white/5 rounded-sm flex items-center gap-3 relative group"
                    >
                      <img
                        src={granite.slabImage || granite.mainImage}
                        alt={granite.name}
                        className="w-12 h-12 rounded-sm object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-serif text-sm text-[#f4f2ee] truncate">{granite.name}</h5>
                        <span className="text-[10px] text-[#a39f97] block truncate">{granite.color}</span>
                        <span className="text-[9px] text-[#c5a880] uppercase tracking-wider block">Polished + Honed</span>
                      </div>
                      <button
                        onClick={() => onRemoveSample(granite.id)}
                        className="text-[#6e6b66] hover:text-red-400 p-1 transition-colors"
                        title="Remove sample"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Request Form */}
              <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-white/10">
                <span className="text-xs uppercase tracking-[0.2em] text-[#c5a880] block font-sans font-medium">
                  Complimentary Studio Delivery Details:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Matteo Moretti"
                      className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Architectural Firm / Studio</label>
                    <input
                      type="text"
                      value={formData.firmOrName}
                      onChange={(e) => setFormData({ ...formData, firmOrName: e.target.value })}
                      placeholder="e.g. Studio Bellagio Design"
                      className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="architect@firm.com"
                      className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Phone / WhatsApp *</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Delivery Address *</label>
                  <input
                    required
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Suite 400, 120 Design Boulevard"
                    className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">City & Country *</label>
                    <input
                      required
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Milan / New York"
                      className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#a39f97] block mb-1">Postal Code</label>
                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="10001"
                      className="w-full bg-[#16181b] border border-white/10 rounded-sm px-3 py-2 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="p-3 bg-black/40 border border-[#c5a880]/20 rounded-sm flex items-center gap-2 text-[11px] text-[#a39f97]">
                  <ShieldCheck className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <span>Complimentary express courier service for trade architects and homeowners.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#c5a880] hover:bg-[#b8986c] text-[#0c0d0e] font-semibold text-xs uppercase tracking-[0.25em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Dispatch Sample Presentation Box</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
