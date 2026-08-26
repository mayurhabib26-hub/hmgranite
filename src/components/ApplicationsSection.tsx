import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { APPLICATIONS_DATA } from '../data/content';

interface ApplicationsSectionProps {
  onOpenEnquiry: (context?: string) => void;
}

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({
  onOpenEnquiry,
}) => {
  const [activeAppId, setActiveAppId] = useState<string>(APPLICATIONS_DATA[0].id);

  const currentApp = APPLICATIONS_DATA.find((a) => a.id === activeAppId) || APPLICATIONS_DATA[0];

  return (
    <section id="applications" className="py-24 sm:py-32 bg-[#0c0d0e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Architectural Versatility</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4">
            Designed for Exceptional Spaces
          </h2>

          <p className="text-[#bfbbb2] font-sans text-base sm:text-lg font-light leading-relaxed">
            From monumental cantilevered kitchen monoliths to weather-tested exterior facades, our natural granite transforms vision into permanence.
          </p>
        </div>

        {/* Application Category Tab Buttons */}
        <div className="flex items-center justify-start lg:justify-center overflow-x-auto pb-4 mb-12 no-scrollbar gap-2 sm:gap-3">
          {APPLICATIONS_DATA.map((app) => (
            <button
              key={app.id}
              onClick={() => setActiveAppId(app.id)}
              className={`px-5 py-3 text-xs uppercase tracking-[0.2em] rounded-sm transition-all duration-300 whitespace-nowrap border ${
                activeAppId === app.id
                  ? 'bg-[#c5a880] text-[#0c0d0e] border-[#c5a880] font-semibold shadow-lg'
                  : 'bg-[#141517] text-[#a39f97] border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              {app.title.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Dynamic Detailed Application Showcase */}
        <div className="bg-[#141517] border border-white/10 rounded-sm p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Application Imagery Stage */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/10 group">
                <img
                  src={currentApp.image}
                  alt={currentApp.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs uppercase tracking-[0.2em] text-[#dcd7ce] bg-black/60 backdrop-blur-md p-3 rounded-sm border border-white/10">
                  <span className="text-[#c5a880] font-medium block">{currentApp.subtitle}</span>
                  <span className="text-[11px] text-[#a39f97] normal-case tracking-normal">Ideal calibration: {currentApp.idealThickness}</span>
                </div>
              </div>

              {/* Secondary thumbnail showing detail application */}
              <div className="hidden sm:grid grid-cols-2 gap-4">
                <div className="h-28 rounded-sm overflow-hidden border border-white/10 relative">
                  <img
                    src={currentApp.secondaryImage}
                    alt={`${currentApp.title} detail`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <span className="absolute bottom-2 left-2 text-[10px] uppercase tracking-wider text-white bg-black/60 px-2 py-0.5 rounded">Detail Craft</span>
                </div>

                <div className="h-28 rounded-sm bg-[#1a1c20] border border-white/10 p-3.5 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880] block mb-1">Recommended Stones:</span>
                  <p className="text-xs text-[#f4f2ee] font-light leading-snug">
                    {currentApp.recommendedGranites.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Architectural Narrative & Technical Highlights */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-sans font-medium mb-2 block">
                  Application Profile
                </span>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#f7f5f0] mb-3">
                  {currentApp.title}
                </h3>

                <p className="text-sm text-[#bfbbb2] font-light leading-relaxed mb-6">
                  {currentApp.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-3 mb-8">
                  {currentApp.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#dcd7ce] leading-relaxed font-light">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation CTA */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => onOpenEnquiry(`Consultation for ${currentApp.title}`)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#c5a880] hover:bg-[#b8986c] text-[#0c0d0e] font-semibold text-xs uppercase tracking-[0.25em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Specify for Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#a39f97] text-center sm:text-left">Custom cut-to-size drawing reviews within 24 hours</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
