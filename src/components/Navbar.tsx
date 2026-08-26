import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Box, ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface NavbarProps {
  onOpenEnquiry: (graniteName?: string) => void;
  onOpenSampleKit: () => void;
  sampleCount: number;
  onOpenConsultant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenEnquiry,
  onOpenSampleKit,
  sampleCount,
  onOpenConsultant
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Slab Gallery', href: '#granites' },
    { label: 'Slab ↔ House', href: '#slab-to-residence' },
    { label: 'Signature Slabs', href: '#signature' },
    { label: 'Finishes', href: '#finishes' },
    { label: 'Visualizer', href: '#visualizer' },
    { label: 'Applications', href: '#applications' },
    { label: 'Craftsmanship', href: '#craftsmanship' },
    { label: 'About', href: '#brand-intro' },
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-stone-950/95 backdrop-blur-md py-3.5 border-b border-stone-800 shadow-2xl'
            : 'bg-gradient-to-b from-stone-950/90 via-stone-950/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            id="brand-logo-link"
            href="#home"
            className="group flex flex-col items-start focus:outline-none"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-[0.2em] text-stone-100 font-medium uppercase group-hover:text-amber-300 transition-colors duration-300">
                AURELIA
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 inline-block animate-pulse"></span>
            </div>
            <span className="text-[9px] tracking-[0.3em] uppercase text-stone-400 font-mono">
              Marble & Granite Atelier
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-navigation" className="hidden xl:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`nav-link-${link.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                href={link.href}
                className="text-xs uppercase tracking-wider text-stone-300 hover:text-amber-300 transition-colors duration-200 font-medium py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Actions on the Right */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* AI Stone Consultant trigger */}
            <button
              id="ai-consultant-nav-btn"
              onClick={onOpenConsultant}
              className="text-xs uppercase tracking-wider text-stone-300 border border-stone-700 hover:border-amber-500 hover:text-amber-300 px-3 py-2 rounded-xl transition-all duration-300 flex items-center gap-1.5 bg-stone-900/60"
              title="Get personalized stone recommendations"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Stone Advisor</span>
            </button>

            {/* Sample Box Drawer Trigger */}
            <button
              id="sample-kit-nav-btn"
              onClick={onOpenSampleKit}
              className="relative text-xs uppercase tracking-wider text-stone-300 hover:text-white px-3 py-2 transition-colors flex items-center gap-1.5 bg-stone-900/80 border border-stone-800 rounded-xl"
              title="View your curated sample box"
            >
              <Box className="w-4 h-4 text-amber-400" />
              <span>Samples</span>
              {sampleCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] bg-amber-400 text-stone-950 font-bold rounded-full">
                  {sampleCount}
                </span>
              )}
            </button>

            {/* Primary Enquire CTA */}
            <button
              id="enquire-now-btn"
              onClick={() => onOpenEnquiry()}
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold uppercase tracking-[0.18em] px-4.5 py-2 rounded-xl transition-all duration-300 shadow-md flex items-center gap-1.5"
            >
              <span>Atelier Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              id="mobile-sample-btn"
              onClick={onOpenSampleKit}
              className="p-2 text-stone-300 hover:text-white relative"
              aria-label="View samples"
            >
              <Box className="w-5 h-5 text-amber-400" />
              {sampleCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.2 text-[9px] bg-amber-400 text-stone-950 font-bold rounded-full">
                  {sampleCount}
                </span>
              )}
            </button>

            <button
              id="mobile-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-100 p-2 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="fixed inset-0 z-40 bg-stone-950/98 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 lg:hidden animate-fadeIn"
        >
          <div className="flex flex-col space-y-4 overflow-y-auto max-h-[60vh] pr-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-xl text-stone-200 hover:text-amber-300 tracking-wide transition-colors border-b border-stone-800 pb-2"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultant();
              }}
              className="text-left font-serif text-xl text-amber-300 tracking-wide transition-colors border-b border-stone-800 pb-2 flex items-center justify-between"
            >
              <span>AI Stone Advisor</span>
              <span className="text-[10px] uppercase font-mono tracking-widest bg-amber-500/20 text-amber-300 px-2 py-1 rounded">Interactive</span>
            </button>
          </div>

          <div className="space-y-4 pt-4 border-t border-stone-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full bg-amber-500 text-stone-950 py-3.5 text-center font-semibold text-xs uppercase tracking-[0.2em] rounded-xl"
            >
              Request an Atelier Project Quote
            </button>

            <div className="flex items-center justify-between text-xs text-stone-400 pt-2">
              <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-1 hover:text-white">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>100% Grade-A Slabs</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
