import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Briefcase, 
  Sparkles, 
  Calendar, 
  MapPin, 
  Github, 
  Star, 
  GitFork, 
  ExternalLink,
  Code2,
  Maximize2,
  X,
  Info,
  Flame,
  GitCommit
} from 'lucide-react';
import { Experience } from '../types';
import { PERSONAL_INFO } from '../data/initialData';
import { soundEffects } from '../utils/audio';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experiences
}) => {
  const [selectedEvent, setSelectedEvent] = useState<Experience | null>(null);
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);

  // Generate 365-day GitHub contribution activity data (52 weeks x 7 days)
  const contributionGrid = useMemo(() => {
    const days = [];
    const today = new Date();
    // 365 days back
    for (let i = 364; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      // Realistic activity seed pattern
      const dayOfWeek = d.getDay();
      const month = d.getMonth();
      const pseudoRand = (d.getDate() * 17 + month * 31 + dayOfWeek * 7) % 100;
      let count = 0;
      if (pseudoRand > 75) count = Math.floor((pseudoRand % 6) + 5);
      else if (pseudoRand > 45) count = Math.floor((pseudoRand % 4) + 2);
      else if (pseudoRand > 20) count = 1;

      days.push({
        date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        count,
        dayOfWeek
      });
    }
    return days;
  }, []);

  const pinnedRepos = [
    {
      name: "retro-tamago-engine",
      description: "Draggable virtual pet simulation engine written with React 19, Framer Motion, and Web Audio API synthesized sound.",
      language: "TypeScript",
      stars: 18,
      forks: 4,
      updated: "Updated 2 days ago"
    },
    {
      name: "apc-campus-nav",
      description: "Laboratory room finder and lecture schedule navigator for Asia Pacific College student body.",
      language: "React",
      stars: 26,
      forks: 7,
      updated: "Updated last week"
    },
    {
      name: "pixel-vault-ugc",
      description: "In-browser texture packer, nearest-neighbor zoom canvas, and sprite sheet JSON metadata generator.",
      language: "TypeScript",
      stars: 31,
      forks: 9,
      updated: "Updated 3 weeks ago"
    },
    {
      name: "devsprint-student-taskboard",
      description: "Keyboard-driven markdown Kanban board for collegiate group project sprints.",
      language: "JavaScript",
      stars: 12,
      forks: 2,
      updated: "Updated last month"
    }
  ];

  const handleOpenEvent = (exp: Experience) => {
    soundEffects.click();
    setSelectedEvent(exp);
  };

  const getHeatmapColor = (count: number) => {
    if (count === 0) return 'bg-neutral-200 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700/60';
    if (count <= 2) return 'bg-emerald-300 dark:bg-emerald-900 border-emerald-400 dark:border-emerald-800';
    if (count <= 5) return 'bg-emerald-500 dark:bg-emerald-600 border-emerald-600 dark:border-emerald-500';
    return 'bg-emerald-400 dark:bg-emerald-400 border-emerald-300 dark:border-emerald-300 shadow-sm';
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1 font-mono">
          <span>EXPERIENCE & LOG</span>
          <span aria-hidden="true">·</span>
          <span>EVENTS GALLERY</span>
          <span aria-hidden="true">·</span>
          <span>365-DAY GITHUB ACTIVITY</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Experience Log & Activity Gallery
        </h1>
        <p className="mt-2 text-sm text-muted max-w-2xl leading-relaxed">
          Gallery of hackathons, collegiate symposiums, and engineering labs at Asia Pacific College, paired with 365-day GitHub contribution metrics.
        </p>
      </div>

      {/* 1. GALLERY VIEW OF EVENTS (Images of events with hover brief description & modal on click) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-subtle">
          <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>COLLEGIATE & EVENT GALLERY VIEW ({experiences.length} EVENTS)</span>
          </div>
          <span className="text-[11px] font-pixel text-muted">
            HOVER FOR QUICK INTEL · CLICK TO EXPAND
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {experiences.map((event) => (
            <motion.div
              key={event.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={() => setHoveredEventId(event.id)}
              onMouseLeave={() => setHoveredEventId(null)}
              onClick={() => handleOpenEvent(event)}
              className="relative overflow-hidden rounded-2xl border border-subtle bg-surface hover:border-strong transition-all cursor-pointer group shadow-sm flex flex-col"
            >
              {/* Event Image Banner with Hover Popup Description Overlay */}
              <div className="relative aspect-video w-full overflow-hidden bg-surface-elevated">
                {event.imageUrl ? (
                  <img
                    src={event.imageUrl}
                    alt={event.role}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-pixel text-muted">
                    EVENT PHOTO
                  </div>
                )}

                {/* Event Category Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-white text-[10px] font-pixel border border-white/20 uppercase tracking-wider">
                    {event.badge || event.type}
                  </span>
                </div>

                {/* Brief description popup overlay on hover */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-emerald-400 font-pixel text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" /> BRIEF EVENT INTEL:
                  </span>
                  <p className="text-white text-xs sm:text-sm font-medium leading-snug drop-shadow line-clamp-3">
                    {event.highlights || event.description}
                  </p>
                  <div className="pt-2 mt-2 border-t border-white/20 flex items-center justify-between text-[11px] font-pixel text-white/80">
                    <span>{event.period}</span>
                    <span className="text-emerald-300 flex items-center gap-1 font-bold">
                      CLICK TO VIEW CASE STUDY <Maximize2 className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Event Card Lower Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
                    <Calendar className="w-3 h-3" />
                    <span>{event.period}</span>
                    <span aria-hidden="true">·</span>
                    <MapPin className="w-3 h-3" />
                    <span>{event.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-primary group-hover:underline">
                    {event.role}
                  </h3>
                  <div className="text-xs text-muted font-medium">
                    {event.organization}
                  </div>
                </div>

                <p className="text-xs text-muted line-clamp-2 pt-1 border-t border-subtle/50">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. GITHUB REPOSITORIES & 365-DAY GRID (Green & Gray Cells) */}
      <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-subtle">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono">
              <Github className="w-4 h-4" />
              <span>GITHUB 365-DAY COMMIT ACTIVITY GRAPH</span>
            </div>
            <p className="text-xs text-muted mt-0.5">
              github.com/sophiajuan · Continuous collegiate & independent engineering
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
              <Flame className="w-3.5 h-3.5" /> 842 Contributions (Past Year)
            </span>
          </div>
        </div>

        {/* 365-Day Activity Grid (52 Weeks x 7 Days) */}
        <div className="space-y-2">
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[700px] space-y-1">
              {/* Month Markers */}
              <div className="flex text-[10px] font-mono text-muted pl-6 justify-between pr-2">
                <span>Nov</span>
                <span>Dec</span>
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
                <span>Aug</span>
                <span>Sep</span>
                <span>Oct</span>
              </div>

              {/* 7 Days of Rows */}
              <div className="flex gap-1">
                {/* Day of Week Labels */}
                <div className="flex flex-col justify-between text-[9px] font-mono text-muted pr-1 h-[88px]">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* 52 Columns of 7 Squares */}
                <div className="grid grid-flow-col grid-rows-7 gap-1">
                  {contributionGrid.map((day, i) => (
                    <div
                      key={i}
                      title={`${day.count} contributions on ${day.date}`}
                      className={`w-2.5 h-2.5 rounded-[2px] border ${getHeatmapColor(day.count)} transition-transform hover:scale-150 cursor-pointer`}
                    />
                  ))}
                </div>
              </div>

              {/* Legend Strip */}
              <div className="flex items-center justify-between pt-2 text-[10px] font-mono text-muted">
                <span>Total active streak: 19 days · Longest streak: 42 days</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-300 dark:bg-emerald-900 border border-emerald-400 dark:border-emerald-800" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500 dark:bg-emerald-600 border border-emerald-600 dark:border-emerald-500" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-emerald-400 border border-emerald-300 dark:border-emerald-300" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Repositories Strip */}
        <div className="pt-4 border-t border-subtle space-y-3">
          <h4 className="text-xs font-mono font-bold text-muted uppercase">
            PINNED OPEN-SOURCE REPOSITORIES
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pinnedRepos.map((repo) => (
              <div
                key={repo.name}
                className="p-3.5 rounded-xl border border-subtle bg-surface-elevated flex flex-col justify-between hover:border-strong transition-all"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-primary font-mono flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-muted" />
                      <span>{repo.name}</span>
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-muted">
                      Public
                    </span>
                  </div>
                  <p className="text-[11px] text-muted mt-1 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="pt-2 mt-2 border-t border-subtle/50 flex items-center justify-between text-[11px] font-mono text-muted">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{repo.language}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" /> {repo.forks}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Modal for Clicked Event */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-subtle bg-surface p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
                  <span>{selectedEvent.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedEvent.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedEvent.organization}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-primary">
                  {selectedEvent.role}
                </h2>
              </div>

              {selectedEvent.imageUrl && (
                <div className="rounded-2xl overflow-hidden border border-subtle aspect-video">
                  <img
                    src={selectedEvent.imageUrl}
                    alt={selectedEvent.role}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-3 text-xs sm:text-sm">
                <p className="text-primary leading-relaxed">
                  {selectedEvent.description}
                </p>

                {selectedEvent.bullets && selectedEvent.bullets.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <h4 className="font-pixel text-xs font-bold text-muted uppercase">
                      KEY EVENT HIGHLIGHTS & OUTCOMES:
                    </h4>
                    <ul className="list-disc pl-4 space-y-1 text-muted">
                      {selectedEvent.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-subtle flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
                >
                  Close Event Log
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
