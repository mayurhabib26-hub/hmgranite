import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/content';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? TESTIMONIALS_DATA.length - 1 : prevIndex - 1));
  };

  const next = () => {
    setCurrentIndex((prevIndex) => (prevIndex === TESTIMONIALS_DATA.length - 1 ? 0 : prevIndex + 1));
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="py-24 sm:py-32 bg-[#0e0f11] relative border-b border-white/5 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Industry Accolades</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl text-[#f7f5f0] tracking-wide uppercase font-light mb-14">
          Trusted by Designers, Architects & Homeowners
        </h2>

        {/* Minimalist Editorial Carousel */}
        <div className="bg-[#141517] border border-white/10 rounded-sm p-8 sm:p-14 relative shadow-2xl">
          <Quote className="w-12 h-12 text-[#c5a880]/20 mx-auto mb-6 stroke-1" />

          <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#f4f2ee] font-light leading-relaxed mb-8 italic max-w-3xl mx-auto">
            "{current.quote}"
          </p>

          <div>
            <h4 className="font-serif text-lg text-[#c5a880] font-normal">
              {current.name}
            </h4>
            <p className="text-xs uppercase tracking-widest text-[#a39f97] mt-1 font-sans">
              {current.role} • {current.firmOrCity}
            </p>
            <span className="inline-block mt-2 px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase tracking-wider text-[#8c8983]">
              Project: {current.projectType}
            </span>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-white/5">
            <button
              onClick={prev}
              className="p-2.5 rounded-full border border-white/10 text-[#a39f97] hover:text-white hover:border-[#c5a880] transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === idx ? 'bg-[#c5a880] w-6' : 'bg-white/20'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2.5 rounded-full border border-white/10 text-[#a39f97] hover:text-white hover:border-[#c5a880] transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
