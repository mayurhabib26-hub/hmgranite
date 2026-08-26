import React, { useState } from 'react';
import { X, MapPin, Calendar, Layers, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onDiscussProject,
}) => {
  if (!project) return null;

  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string>(project.mainImage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-fadeIn overflow-y-auto">
      <div className="bg-[#121316] border border-white/10 rounded-sm max-w-5xl w-full my-auto overflow-hidden shadow-2xl relative flex flex-col max-h-[92vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#a39f97] hover:text-white bg-black/60 hover:bg-black/90 border border-white/10 rounded-full transition-colors"
          aria-label="Close Project View"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Container */}
        <div className="overflow-y-auto">
          
          {/* Hero Image */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-black">
            <img
              src={selectedGalleryImg}
              alt={project.title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-black/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] block mb-1 font-sans font-medium">
                  {project.category} • Case Study
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f5f0]">
                  {project.title}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#dcd7ce] bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/10 self-start sm:self-auto">
                <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>{project.location}</span>
              </div>
            </div>
          </div>

          {/* Project Content Body */}
          <div className="p-6 sm:p-10 space-y-8">
            
            {/* Gallery Thumbnails */}
            {project.gallery.length > 1 && (
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#a39f97] block mb-3">
                  Architectural Views:
                </span>
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {project.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedGalleryImg(img)}
                      className={`relative w-24 h-16 rounded-sm overflow-hidden border shrink-0 transition-all ${
                        selectedGalleryImg === img ? 'border-[#c5a880] ring-1 ring-[#c5a880]' : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Gallery view ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#16181b] border border-white/5 rounded-sm text-xs">
              <div>
                <span className="text-[#a39f97] block mb-0.5">Year Completed</span>
                <span className="text-[#f4f2ee] font-medium flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#c5a880]" />
                  {project.year}
                </span>
              </div>

              <div>
                <span className="text-[#a39f97] block mb-0.5">Granite Specified</span>
                <span className="text-[#c5a880] font-medium flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  {project.graniteUsed.join(', ')}
                </span>
              </div>

              <div>
                <span className="text-[#a39f97] block mb-0.5">Application Scope</span>
                <span className="text-[#f4f2ee] font-medium">{project.application}</span>
              </div>

              <div>
                <span className="text-[#a39f97] block mb-0.5">Architecture Lead</span>
                <span className="text-[#f4f2ee] font-medium flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#c5a880]" />
                  {project.architect || 'Private Atelier'}
                </span>
              </div>
            </div>

            {/* Narrative & Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-7">
                <h3 className="font-serif text-xl text-[#f7f5f0] mb-3">The Architectural Vision</h3>
                <p className="text-sm text-[#ccc8bf] font-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="md:col-span-5 bg-[#0e0f11] p-5 rounded-sm border border-white/5">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#c5a880] mb-3 font-sans">
                  Execution Highlights
                </h4>
                <div className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#dcd7ce] font-light leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#a39f97]">
                Require custom stone specification for a similar scale project?
              </span>

              <button
                onClick={() => {
                  onClose();
                  onDiscussProject(project.title);
                }}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#c5a880] hover:bg-[#b8986c] text-[#0c0d0e] font-semibold text-xs uppercase tracking-[0.25em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
