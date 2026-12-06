import React, { useState } from 'react';
import { 
  Cat, 
  Sun, 
  Moon, 
  Contrast, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  Sparkles,
  Layers,
  Code2,
  FolderTree,
  Mail,
  Palette
} from 'lucide-react';
import { ThemeMode } from '../types';
import { soundEffects } from '../utils/audio';

interface HeaderProps {
  theme: ThemeMode;
  onCycleTheme: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  isPetOpen: boolean;
  onTogglePet: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
  onOpenMobilePanel?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onCycleTheme,
  audioEnabled,
  onToggleAudio,
  isPetOpen,
  onTogglePet,
  activeTab,
  onSelectTab,
  onOpenAdmin,
  isAdminLoggedIn,
  onOpenMobilePanel
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'About', icon: FolderTree },
    { id: 'stack', label: 'Tech Stack', icon: Layers },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'experience', label: 'Experience Log', icon: Sparkles },
    { id: 'reachout', label: 'Reachout', icon: Mail },
  ];

  const isItemActive = (id: string) => {
    if (id === 'projects') {
      return activeTab === 'projects' || activeTab === 'tech-projects' || activeTab === 'arts-projects';
    }
    if (id === 'reachout') {
      return activeTab === 'reachout' || activeTab === 'community-contact';
    }
    return activeTab === id;
  };

  const handleNavClick = (id: string) => {
    soundEffects.click();
    onSelectTab(id);
    setIsMenuOpen(false);
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case 'dark':
        return <Moon className="w-3.5 h-3.5 text-blue-400" />;
      case 'greyscale':
        return <Contrast className="w-3.5 h-3.5 text-neutral-400" />;
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'light': return 'LIGHT';
      case 'dark': return 'DARK';
      case 'greyscale': return 'GREY';
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Zone 1: Mobile Left-Side Panel Trigger & Desktop Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Mobile Left-Side Panel Launcher Button */}
          {onOpenMobilePanel && (
            <button
              type="button"
              onClick={() => {
                soundEffects.click();
                onOpenMobilePanel();
              }}
              aria-label="Open mobile left side panel"
              className="md:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-subtle hover:bg-black/5 dark:hover:bg-white/5 text-primary active:scale-95 transition-all cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <FolderTree className="w-4 h-4 text-emerald-500" />
              <span className="font-pixel text-[11px] font-bold tracking-wider text-primary">PANEL</span>
            </button>
          )}

          {/* Desktop Brand Wordmark (Hidden on mobile per user request) */}
          <button 
            type="button"
            onClick={() => handleNavClick('about')}
            className="hidden md:flex items-center gap-2 text-left group cursor-pointer"
          >
            <div className="w-7 h-7 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-pixel text-sm font-bold shadow-sm">
              SY
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-primary whitespace-nowrap">
                Sophia Ysabel Juan
              </span>
              <span className="text-[10px] text-muted font-pixel tracking-wider uppercase">
                Asia Pacific College · IT
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Interactive Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 shadow-sm'
                    : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5 opacity-70" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Interactive Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Exactly ONE Unified Launcher Button for Pixel Tomago & AI Chatbot */}
          <button
            type="button"
            onClick={() => {
              soundEffects.meow();
              onTogglePet();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-pixel font-bold transition-all border ${
              isPetOpen
                ? 'bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/50 shadow-sm'
                : 'bg-black/5 dark:bg-white/5 border-transparent text-muted hover:text-primary'
            }`}
            title="Toggle Draggable Pixel Tomago & AI Chatbot Popup"
          >
            <Cat className={`w-3.5 h-3.5 ${isPetOpen ? 'animate-bounce' : ''}`} />
            <span className="hidden sm:inline">TOMAGO · AI</span>
          </button>

          {/* 3-Way Theme Switcher (Light / Dark / Greyscale) */}
          <button
            type="button"
            onClick={onCycleTheme}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-mono border border-subtle hover:bg-black/5 dark:hover:bg-white/5 transition-all text-primary"
            title={`Current theme: ${theme}. Click to cycle Light → Dark → Greyscale`}
          >
            {getThemeIcon()}
            <span className="text-[11px] font-pixel tracking-wider hidden xs:inline">{getThemeLabel()}</span>
          </button>

        {/* Audio Effects Toggle */}
          <button
            type="button"
            onClick={onToggleAudio}
            className="p-2 rounded-lg border border-subtle hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-muted hover:text-primary"
            title={audioEnabled ? "8-Bit Sound Effects Enabled" : "8-Bit Sound Effects Muted"}
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 opacity-40" />}
          </button>

          {/* Mobile Menu Dropdown Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-subtle text-muted hover:text-primary"
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div 
          className="md:hidden border-b px-4 py-3 space-y-1 transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
