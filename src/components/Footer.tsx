import React from 'react';
import { ArrowUp, Instagram, Facebook, Phone, Mail, MapPin, Globe, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08090a] text-[#8c8983] border-t border-white/10 font-sans">
      
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand & Manifesto Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="font-serif text-3xl tracking-[0.25em] text-[#f4f2ee] font-medium uppercase">
                  AURELIA
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#c5a880] inline-block"></span>
              </div>
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#a39f97] font-light">
                Natural Granite & Stone Atelier
              </span>
            </a>

            <p className="text-xs text-[#a39f97] leading-relaxed font-light max-w-sm">
              {COMPANY_INFO.description}
            </p>

            <div className="flex items-center space-x-3 text-xs">
              <a
                href={COMPANY_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-sm bg-white/5 hover:bg-[#c5a880] hover:text-black text-[#dcd7ce] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-sm bg-white/5 hover:bg-[#c5a880] hover:text-black text-[#dcd7ce] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/18008427866`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-sm bg-white/5 hover:bg-[#c5a880] hover:text-black text-[#dcd7ce] transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#f4f2ee]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#home" className="hover:text-[#c5a880] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#c5a880] transition-colors">Heritage & Atelier</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Granite Catalogue</a></li>
              <li><a href="#signature" className="hover:text-[#c5a880] transition-colors">Signature Slabs</a></li>
              <li><a href="#applications" className="hover:text-[#c5a880] transition-colors">Applications</a></li>
              <li><a href="#finishes" className="hover:text-[#c5a880] transition-colors">Surface Finishes</a></li>
              <li><a href="#projects" className="hover:text-[#c5a880] transition-colors">Project Portfolio</a></li>
              <li><a href="#contact" className="hover:text-[#c5a880] transition-colors">Contact & Quotes</a></li>
            </ul>
          </div>

          {/* Granite Varieties Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#f4f2ee]">
              Featured Varieties
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Absolute Black (Obsidian Jet)</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Black Galaxy (Gold Quartz)</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Imperial White (Tadpatri)</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Steel Grey (Pewter Suede)</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Titanium Gold Exotic (Fluid Rivers)</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Alaska White (Bookmatched)</a></li>
              <li><a href="#granites" className="hover:text-[#c5a880] transition-colors">Verde Emerald Galaxy (Labradorite)</a></li>
            </ul>
          </div>

          {/* Trade & Global Logistics Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#f4f2ee]">
              Trade & Architect Concierge
            </h4>
            <p className="text-xs text-[#a39f97] leading-relaxed">
              We provide architects and interior designers with high-resolution CAD texture maps, physical swatch sample boxes, and test reports.
            </p>
            <div className="p-3 bg-[#121316] border border-white/5 rounded-sm text-xs space-y-1">
              <span className="text-[#c5a880] block font-medium">Direct Trade Portal:</span>
              <a href={`mailto:${COMPANY_INFO.tradeEmail}`} className="text-[#f4f2ee] hover:text-[#c5a880] block">
                {COMPANY_INFO.tradeEmail}
              </a>
              <span className="text-[11px] text-[#6e6b66]">White-Glove Global Shipping in Fumigated Timber A-Frames</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6e6b66]">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} AURELIA STONE ATELIER. All Rights Reserved.</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>Direct Natural Granite Extraction & Processing</span>
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#a39f97] hover:text-[#c5a880] transition-colors uppercase tracking-widest text-[10px]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#c5a880]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
