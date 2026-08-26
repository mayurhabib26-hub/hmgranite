import React from 'react';
import { ShieldCheck, Award, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { TRUST_STATISTICS } from '../data/content';

export const TrustAndStats: React.FC = () => {
  const certifications = [
    { title: '100% Grade A Natural Slabs', desc: 'Zero micro-fractures, optical clarity' },
    { title: 'Ultrasonic 3D Scan Tested', desc: 'Structural continuity verification' },
    { title: 'ISO 9001 Certified Processing', desc: 'Italian multi-head diamond calibrations' },
    { title: 'Direct Quarry Sourcing', desc: 'Unbroken provenance and batch control' },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#0c0d0e] relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4 Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-16 border-b border-white/10">
          {TRUST_STATISTICS.map((stat, idx) => (
            <div key={idx} className="flex flex-col text-left">
              <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#f7f5f0] font-light mb-1">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#c5a880] font-sans font-medium mb-1">
                {stat.label}
              </span>
              <span className="text-xs text-[#8c8983] font-light">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </div>

        {/* 4 Trust Standard Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-16">
          {certifications.map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#141517] border border-white/5 rounded-sm flex items-start gap-4 hover:border-[#c5a880]/30 transition-colors"
            >
              <ShieldCheck className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-base text-[#f4f2ee] mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-[#8c8983] font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
