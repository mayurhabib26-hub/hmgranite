import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_POSTS, COMPANY_INFO } from '../data/content';

export const InstagramShowcase: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#0c0d0e] relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-2">
              <Instagram className="w-3.5 h-3.5" />
              <span>Visual Gallery</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f5f0] tracking-wide uppercase font-light">
              Follow The Stone
            </h2>
          </div>

          <a
            href={COMPANY_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#c5a880] hover:text-[#dfcaa8] font-medium border-b border-[#c5a880] pb-1 self-start sm:self-auto"
          >
            <span>Follow Us on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 6 Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((item) => (
            <a
              key={item.id}
              href={COMPANY_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-sm overflow-hidden border border-white/10 bg-black block"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-85 group-hover:opacity-100"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3.5 text-left">
                <Instagram className="w-4 h-4 text-[#c5a880] self-end" />
                <div>
                  <span className="text-[10px] text-white font-medium line-clamp-2 leading-tight block mb-1">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#c5a880] font-mono">
                    {item.tag}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
