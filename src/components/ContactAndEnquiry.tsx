import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { GRANITES_DATA } from '../data/granites';

interface ContactAndEnquiryProps {
  initialGraniteName?: string;
}

export const ContactAndEnquiry: React.FC<ContactAndEnquiryProps> = ({
  initialGraniteName = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: 'Luxury Villa / Private Residence',
    graniteRequirement: initialGraniteName || 'Absolute Black',
    quantity: '500 - 1,500 Sq. Ft.',
    deliveryLocation: '',
    includeSamples: false,
    message: '',
  });

  useEffect(() => {
    if (initialGraniteName) {
      setFormData((prev) => ({ ...prev, graniteRequirement: initialGraniteName }));
    }
  }, [initialGraniteName]);

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#0c0d0e] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section 21: Full-Width Cinematic Final CTA Header */}
        <div className="relative rounded-sm overflow-hidden border border-[#c5a880]/30 mb-20 bg-gradient-to-r from-[#141517] to-[#0e0f11] p-8 sm:p-14 lg:p-16 text-center shadow-2xl">
          <div className="absolute inset-0 z-0 opacity-25">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
              alt="Luxury Granite Architecture Atelier"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/80" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Atelier Consultation</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4 leading-tight">
              Bring Your Vision to Stone
            </h2>

            <p className="text-[#d4cfc7] font-sans text-base sm:text-lg font-light leading-relaxed mb-8">
              Tell us about your project specifications, required slab quantities, and aesthetic vision. Our architectural stone team delivers comprehensive cut-to-size quotes within 24 hours.
            </p>
          </div>
        </div>

        {/* Section 22: Contact / Enquiry Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Atelier Concierge Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-sans font-medium mb-2 block">
                Atelier Concierge
              </span>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#f7f5f0] mb-4">
                Visit Our Showrooms & Slab Galleries
              </h3>

              <p className="text-sm text-[#bfbbb2] font-light leading-relaxed mb-8">
                Experience full-scale monolithic slabs in natural daylight. Schedule a private appointment for you or your design clients with our material specialists.
              </p>

              {/* Direct Info List */}
              <div className="space-y-6 text-xs text-[#dcd7ce]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                  <div>
                    <span className="text-[#a39f97] block mb-0.5 uppercase tracking-wider">Main Atelier & Gallery:</span>
                    <p className="text-sm text-[#f4f2ee] font-medium">{COMPANY_INFO.showroomAddress}</p>
                    <span className="text-[11px] text-[#8c8983]">{COMPANY_INFO.quarryOffices}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                  <div>
                    <span className="text-[#a39f97] block mb-0.5 uppercase tracking-wider">Direct Telephone:</span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-sm text-[#f4f2ee] hover:text-[#c5a880] font-medium block">
                      {COMPANY_INFO.phone} (Toll-Free)
                    </a>
                    <span className="text-[11px] text-[#8c8983]">International: {COMPANY_INFO.intlPhone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                  <div>
                    <span className="text-[#a39f97] block mb-0.5 uppercase tracking-wider">Electronic Inquiries:</span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm text-[#f4f2ee] hover:text-[#c5a880] font-medium block">
                      {COMPANY_INFO.email}
                    </a>
                    <span className="text-[11px] text-[#8c8983]">Architectural Specifiers: {COMPANY_INFO.tradeEmail}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                  <div>
                    <span className="text-[#a39f97] block mb-0.5 uppercase tracking-wider">Gallery Operating Hours:</span>
                    <p className="text-xs text-[#f4f2ee]">{COMPANY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <div className="p-4 bg-[#141517] border border-[#c5a880]/30 rounded-sm flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#c5a880] font-medium block">Instant WhatsApp Concierge</span>
                <span className="text-[11px] text-[#a39f97]">Send slab photos & floor plans directly</span>
              </div>
              <a
                href={`https://wa.me/18008427866?text=Hello%20Aurelia%20Stone,%20I%20would%20like%20to%20enquire%20about%20granite%20slabs`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors text-xs font-semibold uppercase tracking-wider rounded-sm"
              >
                Chat Now
              </a>
            </div>

          </div>

          {/* Right Column: Comprehensive Architectural Enquiry Form */}
          <div className="lg:col-span-7 bg-[#141517] border border-white/10 rounded-sm p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#c5a880]/20 border border-[#c5a880] flex items-center justify-center mx-auto text-[#c5a880]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl text-[#f7f5f0]">Project Enquiry Received</h3>
                <p className="text-sm text-[#bfbbb2] max-w-md mx-auto leading-relaxed font-light">
                  Thank you, {formData.fullName}. Our senior architectural stone specialist has received your specifications for {formData.graniteRequirement}. You will receive a detailed line-item quotation and slab availability breakdown within 24 hours.
                </p>
                <div className="pt-6">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-[#c5a880] text-black text-xs font-semibold uppercase tracking-widest rounded-sm"
                  >
                    Submit Another Specification
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-white/10 pb-4 mb-2">
                  <h3 className="font-serif text-2xl text-[#f7f5f0]">Request a Project Quote</h3>
                  <span className="text-xs text-[#a39f97] font-light">Direct trade & residential pricing with no intermediaries</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Lord Alexander Vance"
                      className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alexander@estatedesign.com"
                      className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Phone / WhatsApp Number *</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 234-5678"
                      className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Project Type</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    >
                      <option value="Luxury Villa / Private Residence">Luxury Villa / Private Residence</option>
                      <option value="Penthouse / Apartment Suite">Penthouse / Apartment Suite</option>
                      <option value="5-Star Hotel / Resort">5-Star Hotel / Resort</option>
                      <option value="Corporate / Commercial Tower">Corporate / Commercial Tower</option>
                      <option value="Bespoke Kitchen / Bath Remodel">Bespoke Kitchen / Bath Remodel</option>
                      <option value="Exterior Facade & Landscaping">Exterior Facade & Landscaping</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Granite Variety</label>
                    <select
                      value={formData.graniteRequirement}
                      onChange={(e) => setFormData({ ...formData, graniteRequirement: e.target.value })}
                      className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    >
                      {GRANITES_DATA.map((g) => (
                        <option key={g.id} value={g.name}>
                          {g.name} ({g.color})
                        </option>
                      ))}
                      <option value="Custom Exotic Quarry Selection">Custom Exotic Quarry Selection</option>
                      <option value="Multiple Slabs / Mixed Package">Multiple Slabs / Mixed Package</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Estimated Quantity</label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                    >
                      <option value="1 - 2 Jumbo Slabs (Kitchen Island)">1 - 2 Jumbo Slabs (Kitchen Island)</option>
                      <option value="3 - 6 Slabs (Full Penthouse / Villa)">3 - 6 Slabs (Full Penthouse / Villa)</option>
                      <option value="500 - 1,500 Sq. Ft.">500 - 1,500 Sq. Ft.</option>
                      <option value="1,500 - 5,000 Sq. Ft.">1,500 - 5,000 Sq. Ft.</option>
                      <option value="5,000+ Sq. Ft. (Commercial / Hotel)">5,000+ Sq. Ft. (Commercial / Hotel)</option>
                      <option value="Custom Cut-to-Size List">Custom Cut-to-Size List</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Delivery Destination (City, Country) *</label>
                  <input
                    required
                    type="text"
                    value={formData.deliveryLocation}
                    onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
                    placeholder="e.g. Zurich, Switzerland / Beverly Hills, CA"
                    className="w-full bg-[#181a1e] border border-white/10 rounded-sm px-3.5 py-2.5 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#a39f97] block mb-1 font-sans">Project Details / Drawing Notes</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention specific edge profiles (e.g. 40mm mitered), finish preferences (honed/leathered), or timeline requirements..."
                    className="w-full bg-[#181a1e] border border-white/10 rounded-sm p-3 text-xs text-[#f4f2ee] focus:border-[#c5a880] focus:outline-none"
                  />
                </div>

                {/* Include Sample Box Checkbox */}
                <div className="flex items-center gap-2.5 p-3 bg-black/40 border border-white/5 rounded-sm">
                  <input
                    type="checkbox"
                    id="sample-check"
                    checked={formData.includeSamples}
                    onChange={(e) => setFormData({ ...formData, includeSamples: e.target.checked })}
                    className="rounded text-[#c5a880] focus:ring-[#c5a880] accent-[#c5a880]"
                  />
                  <label htmlFor="sample-check" className="text-xs text-[#dcd7ce] cursor-pointer">
                    Please also courier a complimentary presentation sample box of this stone.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#c5a880] hover:bg-[#b8986c] text-[#0c0d0e] font-sans font-semibold text-xs uppercase tracking-[0.25em] rounded-sm transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
                >
                  <span>Request Project Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-between text-[11px] text-[#6e6b66] pt-1">
                  <span>Privacy protected • Zero unsolicited spam</span>
                  <span>ISO 9001 Sourced Stone Guarantee</span>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
