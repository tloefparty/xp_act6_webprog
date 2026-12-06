import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Layers, 
  Terminal, 
  Database, 
  Cpu, 
  Sparkles, 
  Palette, 
  Volume2, 
  Boxes,
  CheckCircle2
} from 'lucide-react';
import { TECH_STACK } from '../data/initialData';
import { soundEffects } from '../utils/audio';

export const TechStackGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredTech, setHoveredTech] = useState<typeof TECH_STACK[0] | null>(null);

  const categories = ['All', 'Framework', 'Language', 'Styling', 'Backend', 'Database', 'Design', 'Pixel Art', 'Audio'];

  const filteredStack = selectedCategory === 'All'
    ? TECH_STACK
    : TECH_STACK.filter(t => t.category === selectedCategory);

  const handleTechHover = (tech: typeof TECH_STACK[0]) => {
    soundEffects.click();
    setHoveredTech(tech);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header section with zero-pill metadata */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1 font-mono">
          <span>DIRECTORY</span>
          <span aria-hidden="true">·</span>
          <span>TECH STACK & COMPETENCY</span>
          <span aria-hidden="true">·</span>
          <span>15 TECHNOLOGIES</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Tech Stack & Tooling Gallery
        </h1>
        <p className="mt-2 text-sm text-muted max-w-2xl leading-relaxed">
          Technologies, runtimes, and creative software utilized in building interactive web platforms, collegiate IT projects at Asia Pacific College, and UGC game mods.
        </p>
      </div>

      {/* Infinite Scrolling / Shifting Logo Marquee (Left to Right) */}
      <div className="relative overflow-hidden border rounded-2xl py-5 px-3 bg-surface border-subtle">
        <div className="text-[11px] font-pixel tracking-wider text-muted uppercase px-3 pb-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> INFINITE MARQUEE STREAM
          </span>
          <span className="hidden sm:inline">HOVER BADGES TO POP PROFICIENCY</span>
        </div>

        {/* Marquee Track 1 (Left to Right) */}
        <div className="flex gap-3 overflow-hidden select-none">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
            className="flex gap-3 shrink-0"
          >
            {TECH_STACK.concat(TECH_STACK).map((tech, i) => (
              <motion.div
                key={`marquee-1-${i}`}
                whileHover={{ scale: 1.12, y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                onMouseEnter={() => handleTechHover(tech)}
                onMouseLeave={() => setHoveredTech(null)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-elevated border border-subtle cursor-pointer hover:border-black dark:hover:border-white shadow-sm transition-colors whitespace-nowrap"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-semibold text-primary">{tech.name}</span>
                <span className="text-[10px] font-mono text-muted">[{tech.level}%]</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Marquee Track 2 (Right to Left for dynamic visual counterpoint) */}
        <div className="flex gap-3 overflow-hidden select-none mt-3">
          <motion.div
            animate={{ x: [-1000, 0] }}
            transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
            className="flex gap-3 shrink-0"
          >
            {TECH_STACK.slice().reverse().concat(TECH_STACK.slice().reverse()).map((tech, i) => (
              <motion.div
                key={`marquee-2-${i}`}
                whileHover={{ scale: 1.12, y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                onMouseEnter={() => handleTechHover(tech)}
                onMouseLeave={() => setHoveredTech(null)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-elevated border border-subtle cursor-pointer hover:border-black dark:hover:border-white shadow-sm transition-colors whitespace-nowrap"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className="text-xs font-semibold text-primary">{tech.name}</span>
                <span className="text-[10px] font-mono text-muted">[{tech.category}]</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Interactive Category Segmented Filter Controls */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-surface border border-subtle">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                soundEffects.click();
                setSelectedCategory(cat);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 shadow-sm'
                  : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Interactive Tech Cards with Spring Pop Effects & Tooltips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredStack.map((tech) => (
          <motion.div
            key={tech.name}
            whileHover={{ scale: 1.03, y: -3 }}
            transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            onMouseEnter={() => handleTechHover(tech)}
            className="p-4 rounded-xl border border-subtle bg-surface hover:border-strong transition-all cursor-pointer relative group"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-bold text-primary group-hover:underline">
                  {tech.name}
                </h3>
                <span className="text-[11px] text-muted font-mono">
                  {tech.category}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                  {tech.level}%
                </span>
                <div className="text-[10px] font-pixel text-muted uppercase">
                  PROFICIENCY
                </div>
              </div>
            </div>

            {/* Proficiency Meter */}
            <div className="w-full h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden mb-2.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${tech.level}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-neutral-900 dark:bg-neutral-100 rounded-full"
              />
            </div>

            <p className="text-xs text-muted leading-relaxed">
              {tech.note}
            </p>

            {/* Tooltip on card focus/hover */}
            <div className="mt-3 pt-2 border-t border-subtle flex items-center justify-between text-[10px] font-pixel text-muted">
              <span>ASIA PACIFIC COLLEGE USE</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">VERIFIED</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Focused Tech Detail Inspector Box */}
      <AnimatePresence>
        {hoveredTech && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="p-4 rounded-xl border-2 border-emerald-500/40 bg-surface-elevated shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-sm">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-primary">
                  {hoveredTech.name} · <span className="font-mono text-xs text-muted">{hoveredTech.category}</span>
                </h4>
                <p className="text-xs text-muted">
                  {hoveredTech.note}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-primary self-end sm:self-auto">
              <span>MASTERED: {hoveredTech.level}%</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
