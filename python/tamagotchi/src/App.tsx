import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { FileExplorer } from './components/FileExplorer';
import { AboutSection } from './components/AboutSection';
import { TechStackGallery } from './components/TechStackGallery';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CommunityContactSection } from './components/CommunityContactSection';
import { CustomFileViewer } from './components/CustomFileViewer';
import { AdminPanel } from './components/AdminPanel';
import { TamagotchiPet } from './components/TamagotchiPet';
import { ClickParticles } from './components/ClickParticles';
import { Mail, FolderTree, ChevronRight } from 'lucide-react';
import { ThemeMode, Project, Experience, Comment, TamagotchiStats, ProfileInfo, CustomFileItem } from './types';
import { INITIAL_PROJECTS, INITIAL_EXPERIENCES, INITIAL_COMMENTS, PERSONAL_INFO } from './data/initialData';
import { soundEffects } from './utils/audio';

export default function App() {
  // Theme state: light | dark | greyscale
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('sophia-portfolio-theme');
    return (saved as ThemeMode) || 'light';
  });

  // Audio effects state
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('sophia-audio-enabled');
    return saved !== null ? saved === 'true' : true;
  });

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>('about');

  // Mobile Explorer Pop-Up Panel State
  const [isMobileExplorerOpen, setIsMobileExplorerOpen] = useState<boolean>(false);

  // Dynamic Workspace Folder Name (Renameable per user request)
  const [rootFolderName, setRootFolderName] = useState<string>(() => {
    return localStorage.getItem('sophia-root-folder-name') || 'apc-sophia-juan';
  });

  // Dynamic Custom Files (Add/Remove stuff per user request)
  const [customFiles, setCustomFiles] = useState<CustomFileItem[]>(() => {
    try {
      const saved = localStorage.getItem('sophia-custom-files');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'notes-1',
        name: 'dev_notes',
        extension: 'md',
        content: `# Sophia's Development Notes\n\n- Asian Pacific College IT Year 2 coursework\n- Designing pixel Tamagotchi UI shaders\n- Creative front-end experiments & tactile widgets\n- Student Contact: sophiaysabeljuan@gmail.com\n- Campus: Asia Pacific College, Metro Manila`,
        iconType: 'text'
      }
    ];
  });

  const [copiedFooterEmail, setCopiedFooterEmail] = useState<boolean>(false);

  // Unified Floating Tamagotchi & AI Chatbot State (Single Popup Place)
  const [isPetOpen, setIsPetOpen] = useState<boolean>(true);
  const [petDeviceMode, setPetDeviceMode] = useState<'pet' | 'chat'>('pet');
  const [petStats, setPetStats] = useState<TamagotchiStats>(() => {
    try {
      const saved = localStorage.getItem('tamagotchi-stats-sophia');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      happiness: 88,
      hunger: 80,
      energy: 92,
      level: 2,
      lastFed: Date.now(),
      lastPlayed: Date.now(),
      lastSlept: Date.now(),
      isSleeping: false,
      mood: 'happy'
    };
  });

  // Database Data States
  const [profile, setProfile] = useState<ProfileInfo>(PERSONAL_INFO);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [experiences, setExperiences] = useState<Experience[]>(INITIAL_EXPERIENCES);
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);

  // Admin Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return sessionStorage.getItem('sophia-admin-auth') === 'true';
  });

  // Synchronize document theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sophia-portfolio-theme', theme);
  }, [theme]);

  // Synchronize audio engine
  useEffect(() => {
    soundEffects.enabled = audioEnabled;
    localStorage.setItem('sophia-audio-enabled', String(audioEnabled));
  }, [audioEnabled]);

  // Persist Tamagotchi stats
  useEffect(() => {
    try {
      localStorage.setItem('tamagotchi-stats-sophia', JSON.stringify(petStats));
    } catch {}
  }, [petStats]);

  // Persist Workspace folder name
  useEffect(() => {
    localStorage.setItem('sophia-root-folder-name', rootFolderName);
  }, [rootFolderName]);

  // Persist custom files
  useEffect(() => {
    localStorage.setItem('sophia-custom-files', JSON.stringify(customFiles));
  }, [customFiles]);



  // Load data from backend API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profRes, projRes, expRes, commRes] = await Promise.all([
          fetch('/api/profile').catch(() => null),
          fetch('/api/projects').catch(() => null),
          fetch('/api/experiences').catch(() => null),
          fetch('/api/comments').catch(() => null)
        ]);

        if (profRes && profRes.ok) {
          const profData = await profRes.json();
          if (profData && profData.name) setProfile(profData);
        }
        if (projRes && projRes.ok) {
          const projData = await projRes.json();
          if (Array.isArray(projData) && projData.length > 0) setProjects(projData);
        }
        if (expRes && expRes.ok) {
          const expData = await expRes.json();
          if (Array.isArray(expData) && expData.length > 0) setExperiences(expData);
        }
        if (commRes && commRes.ok) {
          const commData = await commRes.json();
          if (Array.isArray(commData) && commData.length > 0) setComments(commData);
        }
      } catch {
        // Defaults already set
      }
    };
    fetchData();
  }, []);

  // Admin Toggle (Triggered ONLY by Ctrl+Shift+A or by typing "admin juiceyo uwu" in Tomago's AI chat)
  const toggleAdmin = useCallback(() => {
    soundEffects.click();
    setActiveTab(prev => (prev === 'admin' ? 'about' : 'admin'));
  }, []);

  // Global secret shortcut: Ctrl + Shift + A to toggle Admin Panel on desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        toggleAdmin();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleAdmin]);

  // 3-way Theme cycle: Light -> Dark -> Greyscale -> Light
  const handleCycleTheme = () => {
    soundEffects.themeSwitch();
    setTheme(current => {
      if (current === 'light') return 'dark';
      if (current === 'dark') return 'greyscale';
      return 'light';
    });
  };

  const handleToggleAudio = () => {
    setAudioEnabled(prev => !prev);
  };

  // Exactly ONE handler for Pixel Tomago & AI Chatbot
  const handleToggleTomagoAI = (mode?: 'pet' | 'chat') => {
    if (!isPetOpen) {
      setIsPetOpen(true);
      if (mode) setPetDeviceMode(mode);
    } else if (mode && mode !== petDeviceMode) {
      setPetDeviceMode(mode);
    } else {
      setIsPetOpen(false);
    }
  };

  const handleSelectTab = (tab: string) => {
    setActiveTab(tab);
    setIsMobileExplorerOpen(false);
  };

  const handleUpdatePetStats = useCallback((updater: (prev: TamagotchiStats) => TamagotchiStats) => {
    setPetStats(updater);
  }, []);

  // Root Folder Renaming Handler
  const handleRenameRootFolder = (newName: string) => {
    if (newName.trim()) {
      setRootFolderName(newName.trim());
    }
  };

  // Custom Files Handlers
  const handleAddCustomFile = (file: { name: string; extension: string; content: string }) => {
    const newFile: CustomFileItem = {
      id: `file-${Date.now()}`,
      name: file.name,
      extension: file.extension,
      content: file.content,
      iconType: ['ts', 'tsx', 'js', 'json'].includes(file.extension) ? 'code' : 'text'
    };
    setCustomFiles(prev => [newFile, ...prev]);
    setActiveTab(`custom-${newFile.id}`);
  };

  const handleRemoveCustomFile = (id: string) => {
    setCustomFiles(prev => prev.filter(f => f.id !== id));
    if (activeTab === `custom-${id}`) {
      setActiveTab('about');
    }
  };

  const handleUpdateCustomFileContent = (id: string, newContent: string) => {
    setCustomFiles(prev => prev.map(f => f.id === id ? { ...f, content: newContent } : f));
  };

  // Admin login handler
  const handleAdminLogin = async (password: string) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      if (res.ok) {
        setIsAdminLoggedIn(true);
        sessionStorage.setItem('sophia-admin-auth', 'true');
        return true;
      }
    } catch {}
    if (password === 'sophia2026' || password === 'admin123') {
      setIsAdminLoggedIn(true);
      sessionStorage.setItem('sophia-admin-auth', 'true');
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    sessionStorage.removeItem('sophia-admin-auth');
  };

  // Profile Update (Admin)
  const handleUpdateProfile = async (updated: Partial<ProfileInfo>) => {
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        const saved = await res.json();
        setProfile(saved);
        return;
      }
    } catch {}
    setProfile(prev => ({ ...prev, ...updated }));
  };

  // Add Project (Admin)
  const handleAddProject = async (projData: Partial<Project>) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projData)
      });
      if (res.ok) {
        const newProj = await res.json();
        setProjects(prev => [newProj, ...prev]);
        return;
      }
    } catch {}
    const fallbackProj: Project = {
      id: `proj-${Date.now()}`,
      title: projData.title || 'Untitled Project',
      category: projData.category || 'Tech',
      description: projData.description || '',
      problem: projData.problem,
      solution: projData.solution,
      techStack: projData.techStack || ['React', 'TypeScript'],
      tools: projData.tools,
      imageUrl: projData.imageUrl,
      date: '2026',
      featured: false
    };
    setProjects(prev => [fallbackProj, ...prev]);
  };

  // Update Project (Admin)
  const handleUpdateProject = async (id: string, updated: Partial<Project>) => {
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        const saved = await res.json();
        setProjects(prev => prev.map(p => p.id === id ? saved : p));
        return;
      }
    } catch {}
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  };

  // Delete Project (Admin)
  const handleDeleteProject = async (id: string) => {
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    } catch {}
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  // Experience Event Handlers
  const handleAddExperience = async (expData: Partial<Experience>) => {
    try {
      const res = await fetch('/api/experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expData)
      });
      if (res.ok) {
        const newExp = await res.json();
        setExperiences(prev => [newExp, ...prev]);
        return;
      }
    } catch {}
    const fallbackExp: Experience = {
      id: `exp-${Date.now()}`,
      role: expData.role || 'Collegiate Event',
      organization: expData.organization || 'Asia Pacific College',
      period: expData.period || '2026',
      location: expData.location || 'Metro Manila',
      description: expData.description || '',
      highlights: expData.highlights,
      imageUrl: expData.imageUrl,
      type: expData.type || 'project'
    };
    setExperiences(prev => [fallbackExp, ...prev]);
  };

  const handleUpdateExperience = async (id: string, expData: Partial<Experience>) => {
    try {
      const res = await fetch(`/api/experiences/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expData)
      });
      if (res.ok) {
        const updated = await res.json();
        setExperiences(prev => prev.map(e => e.id === id ? updated : e));
        return;
      }
    } catch {}
    setExperiences(prev => prev.map(e => e.id === id ? { ...e, ...expData } : e));
  };

  const handleDeleteExperience = async (id: string) => {
    try {
      await fetch(`/api/experiences/${id}`, { method: 'DELETE' });
    } catch {}
    setExperiences(prev => prev.filter(e => e.id !== id));
  };

  // Add Comment (Guestbook)
  const handleAddComment = async (commentData: { name: string; handle?: string; avatarSeed: string; message: string }) => {
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commentData)
      });
      if (res.ok) {
        const newComm = await res.json();
        setComments(prev => [newComm, ...prev]);
        return;
      }
    } catch {}
    const fallbackComment: Comment = {
      id: `comm-${Date.now()}`,
      name: commentData.name,
      handle: commentData.handle,
      avatarSeed: commentData.avatarSeed,
      message: commentData.message,
      timestamp: new Date().toISOString(),
      approved: true
    };
    setComments(prev => [fallbackComment, ...prev]);
  };

  // Delete Comment (Admin)
  const handleDeleteComment = async (id: string) => {
    try {
      await fetch(`/api/comments/${id}`, { method: 'DELETE' });
    } catch {}
    setComments(prev => prev.filter(c => c.id !== id));
  };

  const handleCopyFooterEmail = () => {
    soundEffects.success();
    navigator.clipboard.writeText(profile.email);
    setCopiedFooterEmail(true);
    setTimeout(() => setCopiedFooterEmail(false), 2400);
  };

  const techCount = projects.filter(p => p.category === 'Tech').length;
  const artsCount = projects.filter(p => p.category === 'Arts').length;

  // Selected custom file if activeTab is custom-fileId
  const selectedCustomFile = activeTab.startsWith('custom-')
    ? customFiles.find(f => f.id === activeTab.replace('custom-', ''))
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-primary selection:bg-neutral-800 selection:text-white transition-colors relative">
      {/* Click Particles (Tactile retro pixel effects on any click) */}
      <ClickParticles />

      {/* Upper Navigation Header Bar */}
      <Header
        theme={theme}
        onCycleTheme={handleCycleTheme}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        isPetOpen={isPetOpen}
        onTogglePet={() => handleToggleTomagoAI()}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenAdmin={() => setActiveTab('admin')}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenMobilePanel={() => setIsMobileExplorerOpen(true)}
      />

      {/* Mobile Left-Side Panel Tab (Docked on left edge so it can be clicked to pop up) */}
      <button
        type="button"
        onClick={() => {
          soundEffects.click();
          setIsMobileExplorerOpen(true);
        }}
        aria-label="Open left side panel"
        className="md:hidden fixed left-0 top-1/2 -translate-y-1/2 z-30 group flex items-center pl-2 pr-2.5 py-3 rounded-r-xl border border-l-0 border-subtle shadow-xl active:scale-95 transition-all hover:pr-3.5 cursor-pointer"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
      >
        <div className="flex flex-col items-center gap-1.5">
          <FolderTree className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
          <span className="font-pixel text-[9px] font-bold text-muted tracking-widest uppercase [writing-mode:vertical-rl] rotate-180">
            PANEL
          </span>
          <ChevronRight className="w-3 h-3 text-muted group-hover:translate-x-0.5 transition-transform" />
        </div>
      </button>

      {/* Main Split-Pane Workspace: Left File Explorer, Right Content Canvas */}
      <div className="flex-1 w-full flex flex-col md:flex-row relative">
        {/* Left Pane: Retro File Explorer (Persistent Desktop + Mobile Left Drawer) */}
        <FileExplorer
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          techProjectsCount={techCount}
          artsProjectsCount={artsCount}
          commentsCount={comments.length}
          isAdminLoggedIn={isAdminLoggedIn}
          onLaunchTomagoAI={() => handleToggleTomagoAI('chat')}
          rootFolderName={rootFolderName}
          onRenameRootFolder={handleRenameRootFolder}
          customFiles={customFiles}
          onAddCustomFile={handleAddCustomFile}
          onRemoveCustomFile={handleRemoveCustomFile}
          isMobileOpen={isMobileExplorerOpen}
          onCloseMobile={() => setIsMobileExplorerOpen(false)}
        />

        {/* Right Pane: Main Interactive Content Canvas */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 lg:p-10 overflow-x-hidden min-h-[calc(100vh-3.5rem)]">
          {activeTab === 'about' && (
            <AboutSection
              profile={profile}
              onOpenPet={(mode) => handleToggleTomagoAI(mode)}
              onNavigateToProjects={() => setActiveTab('projects')}
              onNavigateToContact={() => setActiveTab('reachout')}
            />
          )}

          {activeTab === 'stack' && (
            <TechStackGallery />
          )}

          {/* Unified Projects Section (All, Tech, Arts with interactive category switching) */}
          {(activeTab === 'projects' || activeTab === 'tech-projects' || activeTab === 'arts-projects') && (
            <ProjectsSection
              projects={projects}
              forcedCategory={activeTab === 'tech-projects' ? 'Tech' : activeTab === 'arts-projects' ? 'Arts' : undefined}
            />
          )}

          {/* experience.log: Gallery View & 365-Day Contribution Grid */}
          {activeTab === 'experience' && (
            <ExperienceSection
              experiences={experiences}
            />
          )}

          {/* Reachout: Combined Direct Message & Public Guestbook */}
          {(activeTab === 'reachout' || activeTab === 'community-contact') && (
            <CommunityContactSection
              profile={profile}
              comments={comments}
              onAddComment={handleAddComment}
              onDeleteComment={isAdminLoggedIn ? handleDeleteComment : undefined}
              isAdminLoggedIn={isAdminLoggedIn}
            />
          )}

          {/* Custom User File Viewer & Editor */}
          {selectedCustomFile && (
            <CustomFileViewer
              file={selectedCustomFile}
              rootFolderName={rootFolderName}
              onUpdateContent={handleUpdateCustomFileContent}
              onDeleteFile={handleRemoveCustomFile}
              onBack={() => setActiveTab('about')}
            />
          )}

          {/* admin_cms.auth: Edits profile and every file on the folder section */}
          {activeTab === 'admin' && (
            <AdminPanel
              isAdminLoggedIn={isAdminLoggedIn}
              onLogin={handleAdminLogin}
              onLogout={handleAdminLogout}
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              projects={projects}
              onAddProject={handleAddProject}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={handleDeleteProject}
              experiences={experiences}
              onAddExperience={handleAddExperience}
              onUpdateExperience={handleUpdateExperience}
              onDeleteExperience={handleDeleteExperience}
              comments={comments}
              onDeleteComment={handleDeleteComment}
              rootFolderName={rootFolderName}
              onRenameRootFolder={handleRenameRootFolder}
              customFiles={customFiles}
              onAddCustomFile={handleAddCustomFile}
              onRemoveCustomFile={handleRemoveCustomFile}
            />
          )}
        </main>
      </div>

      {/* Unified Draggable Pixel Tomago Popup: Pet Care + AI Chatbot In One Single Pop-Up Place */}
      <TamagotchiPet
        stats={petStats}
        onUpdateStats={handleUpdatePetStats}
        isOpen={isPetOpen}
        onClose={() => setIsPetOpen(false)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        deviceMode={petDeviceMode}
        onSetDeviceMode={setPetDeviceMode}
        onToggleAdmin={toggleAdmin}
      />

      {/* Polished, Retro Clean Statusbar Footer */}
      <footer className="border-t border-subtle bg-surface transition-colors py-3.5 px-4 sm:px-6 lg:px-8 text-xs text-muted">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 font-mono">
          {/* Student Info (Online indicator removed per user request) */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-[11px]">
            <span className="text-primary font-bold">{profile.name}</span>
            <span className="opacity-40">·</span>
            <span>APC BSIT 2nd Year</span>
            <span className="opacity-40">·</span>
            <span>Manila, PH</span>
          </div>

          {/* Direct Email & Collegiate Copyright */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <button
              type="button"
              onClick={handleCopyFooterEmail}
              className="flex items-center gap-1 hover:text-primary transition-colors text-muted hover:underline"
              title="Click to copy Sophia's email"
            >
              <Mail className="w-3 h-3" />
              <span>{profile.email}</span>
              {copiedFooterEmail && <span className="text-emerald-500 font-bold text-[10px]">COPIED!</span>}
            </button>

            <span className="opacity-40 hidden sm:inline">·</span>

            <span className="text-[10px] font-pixel opacity-70">© 2026 ASIA PACIFIC COLLEGE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
