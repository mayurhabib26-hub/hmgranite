import React, { useState, useMemo } from 'react';
import { Sparkles, MapPin, ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { ProjectItem } from '../types';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectPortfolioProps {
  onOpenEnquiry: (projectName?: string) => void;
}

export const ProjectPortfolio: React.FC<ProjectPortfolioProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Luxury Villas', 'Residential', 'Hotels', 'Commercial', 'Architecture'];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#0c0d0e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#c5a880] font-sans font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Built Architecture & Landmarks</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#f7f5f0] tracking-wide uppercase font-light mb-4">
            Crafted for Exceptional Spaces
          </h2>

          <p className="text-[#bfbbb2] font-sans text-base sm:text-lg font-light leading-relaxed">
            A portfolio of distinguished private villas, luxury hotels, penthouses, and global corporate headquarters featuring Aurelia natural granite.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 mb-12 no-scrollbar gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.18em] rounded-sm transition-all duration-300 whitespace-nowrap border ${
                selectedCategory === cat
                  ? 'bg-[#c5a880] text-[#0c0d0e] border-[#c5a880] font-semibold shadow-md'
                  : 'bg-[#141517] text-[#a39f97] border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProjectModal(project)}
              className="group bg-[#141517] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#c5a880]/50 transition-all duration-500 hover:shadow-2xl cursor-pointer"
            >
              {/* Project Image Stage */}
              <div className="relative aspect-[16/11] overflow-hidden bg-black/60">
                <img
                  src={project.mainImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Top Category Badge */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-black/70 backdrop-blur-md text-[#dcd7ce] border border-white/10 rounded-sm">
                    {project.category}
                  </span>
                </div>

                {/* Location overlay on bottom */}
                <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs text-[#dcd7ce] bg-black/60 px-2.5 py-1 rounded-sm backdrop-blur-sm border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>{project.location}</span>
                </div>
              </div>

              {/* Project Content Box */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#f7f5f0] group-hover:text-[#c5a880] transition-colors mb-2">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-[#c5a880] mb-3">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{project.graniteUsed.join(' • ')}</span>
                  </div>

                  <p className="text-xs text-[#a39f97] line-clamp-2 leading-relaxed font-light mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-[#6e6b66] group-hover:text-[#a39f97] transition-colors">
                    View Case Study
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#c5a880] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {activeProjectModal && (
        <ProjectDetailModal
          project={activeProjectModal}
          onClose={() => setActiveProjectModal(null)}
          onDiscussProject={(title) => onOpenEnquiry(`Discussion for ${title}`)}
        />
      )}
    </section>
  );
};
