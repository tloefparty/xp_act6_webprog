import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Palette, 
  ExternalLink, 
  Github, 
  Maximize2, 
  X, 
  Upload, 
  Check, 
  Sparkles,
  Layers,
  Wrench,
  Search
} from 'lucide-react';
import { Project } from '../types';
import { soundEffects } from '../utils/audio';

interface ProjectsSectionProps {
  projects: Project[];
  forcedCategory?: 'Tech' | 'Arts';
  onOpenProjectModal?: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  forcedCategory
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Tech' | 'Arts'>(forcedCategory || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [customPreviewImage, setCustomPreviewImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Sync forcedCategory if changed from file explorer or header
  React.useEffect(() => {
    if (forcedCategory) {
      setActiveCategory(forcedCategory);
    } else {
      setActiveCategory('All');
    }
  }, [forcedCategory]);

  const filteredProjects = projects.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.techStack && p.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (p.tools && p.tools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (project: Project) => {
    soundEffects.click();
    setSelectedProject(project);
    setCustomPreviewImage(null);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setCustomPreviewImage(null);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        soundEffects.success();
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          setCustomPreviewImage(uploadEvent.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header with Clean Separators */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1 font-mono">
          <span>WORKS</span>
          <span aria-hidden="true">·</span>
          <span>CURATED PORTFOLIO</span>
          <span aria-hidden="true">·</span>
          <span>TECH / UGC & ARTS</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Selected Projects & Creations
        </h1>
        <p className="mt-2 text-sm text-muted max-w-2xl leading-relaxed">
          Interactive web platforms, collegiate software systems built at Asia Pacific College, pixel sprite animations, and digital art assets.
        </p>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Category Segmented Control */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-subtle">
          <button
            type="button"
            onClick={() => {
              soundEffects.click();
              setActiveCategory('All');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeCategory === 'All'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            All Works ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => {
              soundEffects.click();
              setActiveCategory('Tech');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeCategory === 'Tech'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Tech / UGC ({projects.filter(p => p.category === 'Tech').length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEffects.click();
              setActiveCategory('Arts');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeCategory === 'Arts'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Arts & Sprites ({projects.filter(p => p.category === 'Arts').length})</span>
          </button>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search projects or stacks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-subtle bg-surface text-xs text-primary placeholder:text-muted focus:outline-none focus:border-strong transition-colors"
          />
        </div>
      </div>

      {/* Projects Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((project) => {
          const isTech = project.category === 'Tech';
          return (
            <motion.div
              key={project.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-5 rounded-2xl border border-subtle bg-surface hover:border-strong transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Clean unboxed metadata with separators */}
                <div className="flex items-center justify-between text-xs text-muted font-mono">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.date}</span>
                  </div>
                  {project.featured && (
                    <span className="text-[10px] font-pixel text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                      ★ FEATURED
                    </span>
                  )}
                </div>

                {/* Project Image Preview Banner if available */}
                {project.imageUrl && (
                  <div 
                    onClick={() => handleOpenModal(project)}
                    className="relative overflow-hidden rounded-xl border border-subtle aspect-video bg-surface-elevated cursor-pointer group-hover:border-strong transition-colors"
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                      <span className="text-[11px] font-pixel text-white flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" /> CLICK TO EXPAND DETAILS
                      </span>
                    </div>
                  </div>
                )}

                {/* Project Title */}
                <h3 className="text-lg font-bold text-primary group-hover:underline flex items-center justify-between">
                  <span>{project.title}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className="p-1 rounded text-muted hover:text-primary transition-colors"
                    title="Open Detailed Modal"
                  >
                    <Maximize2 className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                  </button>
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Specific: Problem & Solution */}
                {isTech && project.problem && project.solution && (
                  <div className="space-y-2 pt-2 border-t border-subtle/60 text-xs">
                    <div>
                      <span className="font-pixel text-[11px] font-bold text-muted uppercase">PROBLEM: </span>
                      <span className="text-muted">{project.problem}</span>
                    </div>
                    <div>
                      <span className="font-pixel text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">SOLUTION: </span>
                      <span className="text-primary font-medium">{project.solution}</span>
                    </div>
                  </div>
                )}

                {/* Arts Specific: Tools Used & Highlights */}
                {!isTech && project.tools && (
                  <div className="pt-2 border-t border-subtle/60 text-xs">
                    <span className="font-pixel text-[11px] font-bold text-muted uppercase block mb-1">
                      SOFTWARE & TOOLS:
                    </span>
                    <div className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-muted">
                      {project.tools.map((tool, i) => (
                        <React.Fragment key={tool}>
                          <span className="text-primary font-medium">{tool}</span>
                          {i < project.tools!.length - 1 && <span className="opacity-40">·</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Card Footer: Tech Stack Badges or Key Features */}
              <div className="pt-4 mt-4 border-t border-subtle space-y-3">
                {isTech && project.techStack && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-elevated text-primary border border-subtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action button */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className="text-xs font-pixel font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    <span>VIEW CASE STUDY & ASSETS</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <span className="text-[10px] font-mono text-muted">
                    ID: {project.id}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="p-12 text-center border rounded-2xl border-subtle bg-surface space-y-2">
          <p className="text-sm font-semibold text-primary">No projects matched your search.</p>
          <p className="text-xs text-muted">Try clearing the query or switching the category filter.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="mt-2 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-mono"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* High-Resolution Project Preview Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-subtle bg-surface shadow-2xl p-6 sm:p-8 space-y-6"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute top-5 right-5 p-2 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 text-primary transition-colors"
                title="Close modal (Esc)"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>ASIA PACIFIC COLLEGE PORTFOLIO</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">
                  {selectedProject.title}
                </h2>
              </div>

              {/* Visual Showcase / Drag-and-Drop Dropzone for Testing Art Assets */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleFileDrop}
                className={`relative rounded-2xl border-2 border-dashed p-6 text-center transition-all min-h-[180px] flex flex-col items-center justify-center ${
                  isDragging 
                    ? 'border-emerald-500 bg-emerald-500/10' 
                    : 'border-subtle bg-surface-elevated'
                }`}
              >
                {customPreviewImage || selectedProject.imageUrl ? (
                  <div className="relative w-full max-h-80 overflow-hidden rounded-xl">
                    <img 
                      src={customPreviewImage || selectedProject.imageUrl} 
                      alt={selectedProject.title} 
                      className="w-full h-full object-contain mx-auto max-h-80"
                    />
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      <label className="px-2 py-1 rounded bg-black/80 text-white text-[10px] font-pixel cursor-pointer hover:bg-black">
                        CHANGE / UPLOAD
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              const r = new FileReader();
                              r.onload = ev => setCustomPreviewImage(ev.target?.result as string);
                              r.readAsDataURL(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                      {customPreviewImage && (
                        <button
                          type="button"
                          onClick={() => setCustomPreviewImage(null)}
                          className="px-2 py-1 rounded bg-red-600/80 text-white text-[10px] font-pixel hover:bg-red-600"
                        >
                          RESET
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center mx-auto shadow-sm">
                      {selectedProject.category === 'Tech' ? <Code2 className="w-6 h-6" /> : <Palette className="w-6 h-6" />}
                    </div>
                    <h4 className="text-sm font-bold text-primary">
                      {selectedProject.title} Artwork & Prototype Canvas
                    </h4>
                    <p className="text-xs text-muted max-w-md mx-auto">
                      Drag & drop any artwork, sprite sheet, or screenshot PNG here to preview in real-time.
                    </p>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-subtle bg-canvas text-xs font-mono text-primary cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Select local image</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const r = new FileReader();
                            r.onload = ev => setCustomPreviewImage(ev.target?.result as string);
                            r.readAsDataURL(e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Case Study Details */}
              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <h4 className="font-pixel text-xs font-bold text-muted uppercase mb-1">
                    OVERVIEW & CONTEXT:
                  </h4>
                  <p className="text-primary leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.problem && (
                  <div>
                    <h4 className="font-pixel text-xs font-bold text-muted uppercase mb-1">
                      CHALLENGE & PROBLEM STATEMENT:
                    </h4>
                    <p className="text-muted leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>
                )}

                {selectedProject.solution && (
                  <div>
                    <h4 className="font-pixel text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase mb-1">
                      ARCHITECTURAL SOLUTION:
                    </h4>
                    <p className="text-primary leading-relaxed font-medium">
                      {selectedProject.solution}
                    </p>
                  </div>
                )}

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div>
                    <h4 className="font-pixel text-xs font-bold text-muted uppercase mb-2">
                      KEY SPECIFICATIONS & CAPABILITIES:
                    </h4>
                    <ul className="space-y-1.5 pl-4 list-disc text-muted">
                      {selectedProject.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.techStack && (
                  <div className="pt-2 border-t border-subtle">
                    <h4 className="font-pixel text-xs font-bold text-muted uppercase mb-2">
                      TECHNOLOGIES USED:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-elevated text-primary border border-subtle">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer Controls */}
              <div className="pt-4 border-t border-subtle flex items-center justify-between">
                <span className="text-xs font-mono text-muted">
                  Asia Pacific College · Sophia Ysabel M. Juan
                </span>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
