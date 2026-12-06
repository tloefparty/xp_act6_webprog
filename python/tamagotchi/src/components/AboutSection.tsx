import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Download, 
  Copy, 
  Check, 
  Mail, 
  Sparkles, 
  GraduationCap, 
  Calendar, 
  ArrowRight,
  ExternalLink,
  Code2,
  User
} from 'lucide-react';
import { ProfileInfo } from '../types';
import { soundEffects } from '../utils/audio';

interface AboutSectionProps {
  profile: ProfileInfo;
  onOpenPet?: (mode?: 'pet' | 'chat') => void;
  onNavigateToProjects: () => void;
  onNavigateToContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  profile,
  onOpenPet,
  onNavigateToProjects,
  onNavigateToContact
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleCopyEmail = () => {
    soundEffects.success();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleDownloadResume = () => {
    soundEffects.click();
    setIsDownloading(true);

    const resumeText = `=====================================================
${profile.name.toUpperCase()} - CURRICULUM VITAE
${profile.role}
${profile.institution} (${profile.institutionAcronym}), Metro Manila, Philippines
Email: ${profile.email}
GitHub: ${profile.github}
=====================================================

SUMMARY:
${profile.bio}

EDUCATION:
${profile.institution}
${profile.program}
Specialization: ${profile.specialization}
Standing: 2nd Year Regular | Academic Honors: Consistent Dean's List

CORE TECHNICAL STACK:
- Frontend: React 19, TypeScript, Tailwind CSS, Next.js, Framer Motion, HTML5 Canvas
- Backend & Cloud: Node.js, Express, PostgreSQL, RESTful APIs, Python
- Creative Tech: Aseprite (Pixel Art), Blender 3D, Figma, Adobe Photoshop
- Audio & Simulation: Web Audio API, Tamagotchi Needs Simulation Engines

CONTACT & COLLABORATION:
Direct Email: ${profile.email}
Open to: Collegiate Internships, UGC Projects, Frontend Collaborations.
=====================================================`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sophia_Ysabel_Juan_Resume_APC_IT.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => setIsDownloading(false), 800);
  };

  const milestones = [
    {
      year: "2026",
      title: "2nd Year IT Student @ Asia Pacific College",
      detail: "Advancing through Data Structures, Advanced Web Systems, Object-Oriented Software Engineering, and Database Architecture. Building tactile virtual pet UI systems."
    },
    {
      year: "2025",
      title: "UGC Systems & Creative Front-End Prototypes",
      detail: "Developed PixelVault texture packer and interactive campus navigators for APC student batches. Explored 3D hard-surface modeling in Blender."
    },
    {
      year: "2024",
      title: "Enrolled in BSIT at Asia Pacific College",
      detail: "Awarded Dean's List honor standing. Formed collegiate project squads and led front-end web design and UI architecture."
    },
    {
      year: "2023",
      title: "Pixel Art, Game Modding & Web Explorations",
      detail: "Created 50+ custom sprites in Aseprite, designed retro game interfaces, and learned foundational JavaScript and responsive styling."
    }
  ];

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Editorial Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1.5 font-mono">
          <span>PORTFOLIO</span>
          <span aria-hidden="true">·</span>
          <span>ASIA PACIFIC COLLEGE</span>
          <span aria-hidden="true">·</span>
          <span>MANILA, PH</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary">
          {profile.name}
        </h1>
        <p className="mt-2 text-base text-muted max-w-2xl leading-relaxed">
          {profile.role} · {profile.program}
        </p>
      </div>

      {/* Two-Column Hero Split: Bio & Identity on Left, Portrait & Academic Card on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Bio Prose & Action Physics */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
            <h2 className="text-sm font-pixel font-bold tracking-wider text-muted uppercase">
              ABOUT THE DEVELOPER
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-primary">
              {profile.bio}
            </p>
            <div className="space-y-3 text-xs sm:text-sm text-muted leading-relaxed">
              {profile.aboutExtended?.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Personality & Domain Tags */}
            <div className="pt-4 border-t border-subtle">
              <span className="text-[11px] font-pixel text-muted block mb-2 uppercase">
                FOCUS & ROLES:
              </span>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted font-mono">
                {profile.traits?.map((trait, i) => (
                  <React.Fragment key={trait}>
                    <span className="text-primary font-medium">{trait}</span>
                    {i < profile.traits.length - 1 && <span className="opacity-40">/</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row: Resume Download, Copy Email, and Launch Tomago AI */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, x: 3 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadResume}
              disabled={isDownloading}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold shadow-md transition-all hover:bg-neutral-800"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'PREPARING RESUME...' : 'DOWNLOAD RESUME (CV)'}</span>
            </motion.button>

            {/* Copy Email Tooltip */}
            <div className="relative">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-subtle bg-surface hover:bg-surface-elevated text-xs font-mono text-primary transition-colors"
                title="Click to copy email to clipboard"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4 text-muted" />
                )}
                <span>{profile.email}</span>
              </button>

              {copiedEmail && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: -2 }}
                  className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[10px] font-pixel bg-emerald-600 text-white shadow whitespace-nowrap"
                >
                  COPIED TO CLIPBOARD!
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Profile Image Portrait & Academic Card */}
        <div className="lg:col-span-5 space-y-4">
          {/* Profile Photo Card */}
          <div className="p-4 rounded-2xl border border-subtle bg-surface space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-subtle aspect-square max-w-[280px] mx-auto bg-surface-elevated">
              {profile.avatarUrl && !imgError ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <User className="w-12 h-12 text-muted" />
                  <span className="font-bold text-sm text-primary">{profile.shortName}</span>
                  <span className="text-xs text-muted font-mono">{profile.institutionAcronym} IT Student</span>
                </div>
              )}

              {/* Status overlay badge */}
              <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-lg bg-black/75 backdrop-blur-md text-white text-[11px] font-pixel flex items-center justify-between border border-white/10">
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  ● 2ND YEAR IT
                </span>
                <span className="opacity-80">ASIA PACIFIC COLLEGE</span>
              </div>
            </div>

            <div className="text-center pt-1">
              <div className="text-sm font-bold text-primary">{profile.name}</div>
              <div className="text-xs text-muted font-mono">{profile.status}</div>
            </div>
          </div>

          {/* Academic Affiliation Card */}
          <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-subtle">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <GraduationCap className="w-4 h-4 text-amber-500" />
                <span>ACADEMIC AFFILIATION</span>
              </div>
              <span className="text-[10px] font-pixel px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                ENROLLED
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-lg font-bold text-primary">
                {profile.institution}
              </div>
              <div className="text-xs text-muted">
                {profile.location}
              </div>
            </div>

            <div className="space-y-2 pt-2 text-xs text-muted">
              <div className="flex justify-between py-1 border-b border-subtle/50">
                <span>Degree Program:</span>
                <span className="font-semibold text-primary">{profile.program}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-subtle/50">
                <span>Standing:</span>
                <span className="font-semibold text-primary">2nd Year Regular</span>
              </div>
              <div className="flex justify-between py-1 border-b border-subtle/50">
                <span>Major Focus:</span>
                <span className="font-semibold text-primary">{profile.specialization}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Direct Contact:</span>
                <a href={`mailto:${profile.email}`} className="text-primary hover:underline font-mono">
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={onNavigateToContact}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-strong bg-transparent hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900 text-xs font-bold transition-all text-primary"
              >
                <span>SEND DIRECT MESSAGE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Collegiate Milestone Timeline */}
      <div className="pt-6 border-t border-subtle space-y-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-primary">
            Academic & Creative Milestones
          </h2>
          <p className="text-xs text-muted mt-1">
            Chronology of coursework, technical explorations, and project achievements.
          </p>
        </div>

        <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-subtle">
          {milestones.map((item, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-primary bg-canvas group-hover:scale-125 transition-transform" />
              
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-muted">
                  <Calendar className="w-3 h-3" />
                  <span className="font-bold text-primary">{item.year}</span>
                </div>
                <h3 className="text-sm font-bold text-primary">
                  {item.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed max-w-2xl">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
