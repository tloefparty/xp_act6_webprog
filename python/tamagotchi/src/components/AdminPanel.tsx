import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  CheckCircle2, 
  X, 
  Upload, 
  Key, 
  Database, 
  FolderPlus, 
  ShieldCheck, 
  LogOut, 
  User, 
  Image as ImageIcon, 
  FileCode, 
  FileText, 
  Sparkles, 
  Layers, 
  MessageSquare,
  Palette
} from 'lucide-react';
import { Project, Experience, Comment, ProfileInfo, CustomFileItem } from '../types';
import { soundEffects } from '../utils/audio';

interface AdminPanelProps {
  isAdminLoggedIn: boolean;
  onLogin: (password: string) => Promise<boolean>;
  onLogout: () => void;
  profile: ProfileInfo;
  onUpdateProfile: (updated: Partial<ProfileInfo>) => Promise<void>;
  projects: Project[];
  onAddProject: (project: Partial<Project>) => Promise<void>;
  onUpdateProject: (id: string, updated: Partial<Project>) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  experiences: Experience[];
  onAddExperience?: (exp: Partial<Experience>) => Promise<void>;
  onUpdateExperience?: (id: string, exp: Partial<Experience>) => Promise<void>;
  onDeleteExperience?: (id: string) => Promise<void>;
  comments: Comment[];
  onDeleteComment: (id: string) => Promise<void>;
  rootFolderName?: string;
  onRenameRootFolder?: (newName: string) => void;
  customFiles?: CustomFileItem[];
  onAddCustomFile?: (file: { name: string; extension: string; content: string }) => void;
  onRemoveCustomFile?: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isAdminLoggedIn,
  onLogin,
  onLogout,
  profile,
  onUpdateProfile,
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  experiences,
  onAddExperience,
  onUpdateExperience,
  onDeleteExperience,
  comments,
  onDeleteComment,
  rootFolderName = 'apc-sophia-juan',
  onRenameRootFolder,
  customFiles = [],
  onAddCustomFile,
  onRemoveCustomFile
}) => {
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(false);
  const [activeFileTab, setActiveFileTab] = useState<
    'about_me.md' | 'tech_ugc.tsx' | 'digital_arts.tsx' | 'experience.log' | 'comments.db' | 'status.sys' | 'workspace_files.sys'
  >('about_me.md');
  const [newWorkspaceName, setNewWorkspaceName] = useState(rootFolderName);
  const [folderSaveSuccess, setFolderSaveSuccess] = useState(false);
  const [newCustomFileName, setNewCustomFileName] = useState('');
  const [newCustomFileContent, setNewCustomFileContent] = useState('');

  useEffect(() => {
    setNewWorkspaceName(rootFolderName);
  }, [rootFolderName]);

  // --- Profile State ---
  const [profileName, setProfileName] = useState(profile.name);
  const [profileRole, setProfileRole] = useState(profile.role);
  const [profileStatus, setProfileStatus] = useState(profile.status);
  const [profileBio, setProfileBio] = useState(profile.bio);
  const [profileAvatarUrl, setProfileAvatarUrl] = useState(profile.avatarUrl || '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  // --- Projects State ---
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState<'Tech' | 'Arts'>('Tech');
  const [projDescription, setProjDescription] = useState('');
  const [projProblem, setProjProblem] = useState('');
  const [projSolution, setProjSolution] = useState('');
  const [projStack, setProjStack] = useState('');
  const [projImageUrl, setProjImageUrl] = useState('');
  const [isSavingProject, setIsSavingProject] = useState(false);
  const [isAddingNewProject, setIsAddingNewProject] = useState(false);

  // --- Experience Event State ---
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expLocation, setExpLocation] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [expHighlights, setExpHighlights] = useState('');
  const [expImageUrl, setExpImageUrl] = useState('');
  const [isSavingExp, setIsSavingExp] = useState(false);
  const [isAddingNewExp, setIsAddingNewExp] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEffects.click();
    const success = await onLogin(password);
    if (!success) {
      setAuthError(true);
    } else {
      setAuthError(false);
      setPassword('');
      soundEffects.success();
    }
  };

  // Profile Save
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    soundEffects.success();
    try {
      await onUpdateProfile({
        name: profileName,
        role: profileRole,
        status: profileStatus,
        bio: profileBio,
        avatarUrl: profileAvatarUrl
      });
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 2800);
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = ev => {
        soundEffects.click();
        setProfileAvatarUrl(ev.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Start Editing Project
  const handleStartEditProject = (p: Project) => {
    soundEffects.click();
    setEditingProject(p);
    setIsAddingNewProject(false);
    setProjTitle(p.title);
    setProjCategory(p.category);
    setProjDescription(p.description);
    setProjProblem(p.problem || '');
    setProjSolution(p.solution || '');
    setProjStack((p.techStack || p.tools || []).join(', '));
    setProjImageUrl(p.imageUrl || '');
  };

  // Start Adding New Project
  const handleStartAddProject = (defaultCat: 'Tech' | 'Arts') => {
    soundEffects.click();
    setIsAddingNewProject(true);
    setEditingProject(null);
    setProjTitle('');
    setProjCategory(defaultCat);
    setProjDescription('');
    setProjProblem('');
    setProjSolution('');
    setProjStack('');
    setProjImageUrl('');
  };

  // Save Project (Add or Update)
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDescription.trim()) return;

    setIsSavingProject(true);
    soundEffects.success();
    try {
      const stackArr = projStack.split(',').map(s => s.trim()).filter(Boolean);

      if (isAddingNewProject) {
        await onAddProject({
          title: projTitle.trim(),
          category: projCategory,
          description: projDescription.trim(),
          problem: projProblem.trim() || undefined,
          solution: projSolution.trim() || undefined,
          techStack: stackArr,
          tools: projCategory === 'Arts' ? stackArr : undefined,
          imageUrl: projImageUrl.trim() || undefined,
          date: '2026',
          featured: false
        });
        setIsAddingNewProject(false);
      } else if (editingProject) {
        await onUpdateProject(editingProject.id, {
          title: projTitle.trim(),
          category: projCategory,
          description: projDescription.trim(),
          problem: projProblem.trim() || undefined,
          solution: projSolution.trim() || undefined,
          techStack: stackArr,
          tools: projCategory === 'Arts' ? stackArr : undefined,
          imageUrl: projImageUrl.trim() || undefined
        });
        setEditingProject(null);
      }
    } finally {
      setIsSavingProject(false);
    }
  };

  // Start Editing Experience Event
  const handleStartEditExp = (exp: Experience) => {
    soundEffects.click();
    setEditingExp(exp);
    setIsAddingNewExp(false);
    setExpRole(exp.role);
    setExpOrg(exp.organization);
    setExpPeriod(exp.period);
    setExpLocation(exp.location);
    setExpDesc(exp.description);
    setExpHighlights(exp.highlights || '');
    setExpImageUrl(exp.imageUrl || '');
  };

  // Start Adding New Experience Event
  const handleStartAddExp = () => {
    soundEffects.click();
    setIsAddingNewExp(true);
    setEditingExp(null);
    setExpRole('');
    setExpOrg('Asia Pacific College');
    setExpPeriod('2026');
    setExpLocation('Makati City, Metro Manila');
    setExpDesc('');
    setExpHighlights('');
    setExpImageUrl('');
  };

  // Save Experience Event
  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRole.trim() || !expDesc.trim()) return;

    setIsSavingExp(true);
    soundEffects.success();
    try {
      if (isAddingNewExp && onAddExperience) {
        await onAddExperience({
          role: expRole.trim(),
          organization: expOrg.trim(),
          period: expPeriod.trim(),
          location: expLocation.trim(),
          description: expDesc.trim(),
          highlights: expHighlights.trim() || undefined,
          imageUrl: expImageUrl.trim() || undefined,
          type: 'project'
        });
        setIsAddingNewExp(false);
      } else if (editingExp && onUpdateExperience) {
        await onUpdateExperience(editingExp.id, {
          role: expRole.trim(),
          organization: expOrg.trim(),
          period: expPeriod.trim(),
          location: expLocation.trim(),
          description: expDesc.trim(),
          highlights: expHighlights.trim() || undefined,
          imageUrl: expImageUrl.trim() || undefined
        });
        setEditingExp(null);
      }
    } finally {
      setIsSavingExp(false);
    }
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 space-y-6 animate-fadeIn">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-primary">
            Admin CMS Authentication
          </h1>
          <p className="text-xs text-muted">
            Password-protected control panel to edit all portfolio files.
          </p>
        </div>

        <form onSubmit={handleLoginSubmit} className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
          <div>
            <label className="block text-xs font-mono text-muted mb-1">
              Admin Access Key / Password
            </label>
            <input
              type="password"
              required
              autoFocus
              placeholder="Enter password (e.g. sophia2026)"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setAuthError(false);
              }}
              className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
            />
            {authError && (
              <span className="text-[11px] font-pixel text-red-500 mt-1 block">
                INVALID PASSCODE. (Hint: sophia2026 or admin123)
              </span>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold transition-all hover:opacity-90"
          >
            <Key className="w-3.5 h-3.5" />
            <span>UNLOCK ADMIN PANEL</span>
          </button>
        </form>
      </div>
    );
  }

  const techProjects = projects.filter(p => p.category === 'Tech');
  const artsProjects = projects.filter(p => p.category === 'Arts');

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-subtle">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AUTHENTICATED · FULL FOLDER SYSTEM ACCESS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary">
            Folder Section File Editor & CMS
          </h1>
        </div>

        <button
          type="button"
          onClick={() => { soundEffects.click(); onLogout(); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-subtle text-xs font-mono text-muted hover:text-red-500 transition-colors self-start sm:self-auto"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Lock / Logout</span>
        </button>
      </div>

      {/* Tabs reflecting EVERY file in the folder section */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-surface border border-subtle">
        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('about_me.md'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'about_me.md'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>about_me.md</span>
        </button>

        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('tech_ugc.tsx'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'tech_ugc.tsx'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <FileCode className="w-3.5 h-3.5 text-cyan-400" />
          <span>tech_ugc.tsx ({techProjects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('digital_arts.tsx'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'digital_arts.tsx'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <Palette className="w-3.5 h-3.5 text-emerald-400" />
          <span>digital_arts.tsx ({artsProjects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('experience.log'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'experience.log'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>experience.log ({experiences.length})</span>
        </button>

        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('comments.db'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'comments.db'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>comments.db ({comments.length})</span>
        </button>

        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('status.sys'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'status.sys'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>status.sys</span>
        </button>

        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveFileTab('workspace_files.sys'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
            activeFileTab === 'workspace_files.sys'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <FolderPlus className="w-3.5 h-3.5 text-purple-400" />
          <span>workspace_files.sys ({customFiles.length})</span>
        </button>
      </div>

      {/* 1. EDIT FILE: about_me.md */}
      {activeFileTab === 'about_me.md' && (
        <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-subtle">
            <h3 className="text-sm font-bold text-primary font-mono flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-500" />
              <span>EDIT FILE: about_me.md (PROFILE & AVATAR IMAGE)</span>
            </h3>
            <span className="text-[10px] font-mono text-muted">PUT /api/profile</span>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            {/* Avatar Photo Editor */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-surface-elevated border border-subtle">
              <div className="w-20 h-20 rounded-xl overflow-hidden border border-subtle shrink-0 bg-canvas">
                {profileAvatarUrl ? (
                  <img src={profileAvatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted font-pixel">NO IMG</div>
                )}
              </div>
              <div className="flex-1 space-y-2">
                <label className="block text-xs font-mono font-bold text-primary">
                  Profile Photo (Avatar Image)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-mono cursor-pointer hover:opacity-90">
                    <Upload className="w-3 h-3" />
                    <span>Upload Image File</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                  </label>
                  <span className="text-[11px] text-muted">or edit path:</span>
                </div>
                <input
                  type="text"
                  value={profileAvatarUrl}
                  onChange={(e) => setProfileAvatarUrl(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-subtle bg-canvas text-xs font-mono text-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Headline Role</label>
                <input
                  type="text"
                  required
                  value={profileRole}
                  onChange={(e) => setProfileRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-1">Status Banner</label>
              <input
                type="text"
                value={profileStatus}
                onChange={(e) => setProfileStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-1">Bio Summary</label>
              <textarea
                rows={3}
                required
                value={profileBio}
                onChange={(e) => setProfileBio(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              {profileSuccess ? (
                <span className="text-xs font-pixel text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> SAVED & PERSISTED!
                </span>
              ) : <div />}

              <button
                type="submit"
                disabled={isSavingProfile}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90 transition-all shadow"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSavingProfile ? 'SAVING...' : 'SAVE about_me.md'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2 & 3. EDIT FILES: tech_ugc.tsx OR digital_arts.tsx */}
      {(activeFileTab === 'tech_ugc.tsx' || activeFileTab === 'digital_arts.tsx') && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary font-mono flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-emerald-500" />
              <span>
                MANAGE {activeFileTab === 'tech_ugc.tsx' ? 'TECH & UGC' : 'DIGITAL ARTS'} PROJECTS
              </span>
            </h3>
            <button
              type="button"
              onClick={() => handleStartAddProject(activeFileTab === 'tech_ugc.tsx' ? 'Tech' : 'Arts')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New {activeFileTab === 'tech_ugc.tsx' ? 'Tech' : 'Art'} Item</span>
            </button>
          </div>

          {/* Inline Add / Edit Project Form */}
          {(isAddingNewProject || editingProject) && (
            <div className="p-6 rounded-2xl border-2 border-emerald-500/50 bg-surface-elevated space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-subtle">
                <h4 className="text-sm font-bold text-primary font-mono flex items-center gap-1.5">
                  <Edit3 className="w-4 h-4 text-emerald-500" />
                  <span>{isAddingNewProject ? 'ADD NEW PROJECT' : `EDIT: ${editingProject?.title}`}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => { setEditingProject(null); setIsAddingNewProject(false); }}
                  className="p-1 rounded text-muted hover:text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveProject} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">Title *</label>
                    <input
                      type="text"
                      required
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">Category</label>
                    <select
                      value={projCategory}
                      onChange={(e) => setProjCategory(e.target.value as 'Tech' | 'Arts')}
                      className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                    >
                      <option value="Tech">Tech / UGC</option>
                      <option value="Arts">Digital Arts & Sprites</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-muted mb-1">Description *</label>
                  <textarea
                    rows={2}
                    required
                    value={projDescription}
                    onChange={(e) => setProjDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary resize-none"
                  />
                </div>

                {/* Project Image Preview & Upload */}
                <div className="p-3 rounded-xl bg-canvas border border-subtle space-y-2">
                  <label className="block text-xs font-mono font-bold text-primary flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Project Image (Thumbnail & Lightbox)</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-mono cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Upload Image File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const r = new FileReader();
                            r.onload = ev => setProjImageUrl(ev.target?.result as string);
                            r.readAsDataURL(e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                    <span className="text-[11px] text-muted">or image URL / path</span>
                  </div>
                  <input
                    type="text"
                    value={projImageUrl}
                    onChange={(e) => setProjImageUrl(e.target.value)}
                    placeholder="/src/assets/images/... or URL"
                    className="w-full px-3 py-1.5 rounded-lg border border-subtle bg-surface text-xs font-mono text-primary"
                  />
                  {projImageUrl && (
                    <div className="w-36 h-20 rounded-lg overflow-hidden border border-subtle mt-1">
                      <img src={projImageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                {projCategory === 'Tech' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-muted mb-1">Problem Statement</label>
                      <input
                        type="text"
                        value={projProblem}
                        onChange={(e) => setProjProblem(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-muted mb-1">Solution</label>
                      <input
                        type="text"
                        value={projSolution}
                        onChange={(e) => setProjSolution(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-mono text-muted mb-1">
                    {projCategory === 'Tech' ? 'Tech Stack (Comma-separated)' : 'Software Tools (e.g. Aseprite, Photoshop)'}
                  </label>
                  <input
                    type="text"
                    value={projStack}
                    onChange={(e) => setProjStack(e.target.value)}
                    placeholder="React, TypeScript, Tailwind"
                    className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => { setEditingProject(null); setIsAddingNewProject(false); }}
                    className="px-3 py-2 rounded-xl border border-subtle text-xs font-mono text-muted hover:text-primary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingProject}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save to {activeFileTab}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* List of current projects in this file */}
          <div className="space-y-2">
            {(activeFileTab === 'tech_ugc.tsx' ? techProjects : artsProjects).map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl border border-subtle bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-14 h-14 rounded-lg overflow-hidden border border-subtle shrink-0 bg-surface-elevated">
                    {proj.imageUrl ? (
                      <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted font-pixel text-xs">NO IMG</div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary">{proj.title}</h4>
                    <p className="text-xs text-muted truncate max-w-md mt-0.5">{proj.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStartEditProject(proj)}
                    className="p-2 rounded-lg border border-subtle hover:bg-black/5 dark:hover:bg-white/5 text-xs font-mono flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteProject(proj.id)}
                    className="p-2 rounded-lg border border-subtle text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. EDIT FILE: experience.log */}
      {activeFileTab === 'experience.log' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary font-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>EDIT FILE: experience.log (EVENT GALLERY & MILESTONES)</span>
            </h3>
            <button
              type="button"
              onClick={handleStartAddExp}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Event</span>
            </button>
          </div>

          {(isAddingNewExp || editingExp) && (
            <div className="p-6 rounded-2xl border-2 border-amber-500/50 bg-surface-elevated space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-subtle">
                <h4 className="text-sm font-bold text-primary font-mono flex items-center gap-1.5">
                  <Edit3 className="w-4 h-4 text-amber-500" />
                  <span>{isAddingNewExp ? 'ADD EVENT ITEM' : `EDIT: ${editingExp?.role}`}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => { setEditingExp(null); setIsAddingNewExp(false); }}
                  className="p-1 rounded text-muted hover:text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveExp} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">Event / Role Title *</label>
                    <input
                      type="text"
                      required
                      value={expRole}
                      onChange={(e) => setExpRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">Organization / Campus</label>
                    <input
                      type="text"
                      required
                      value={expOrg}
                      onChange={(e) => setExpOrg(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">Period (e.g. 2024 — 2025)</label>
                    <input
                      type="text"
                      value={expPeriod}
                      onChange={(e) => setExpPeriod(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted mb-1">Location</label>
                    <input
                      type="text"
                      value={expLocation}
                      onChange={(e) => setExpLocation(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-muted mb-1">Event Photo URL / Upload</label>
                  <div className="flex items-center gap-2 mb-1">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-mono cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const r = new FileReader();
                            r.onload = ev => setExpImageUrl(ev.target?.result as string);
                            r.readAsDataURL(e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={expImageUrl}
                    onChange={(e) => setExpImageUrl(e.target.value)}
                    placeholder="/src/assets/images/... or URL"
                    className="w-full px-3 py-1.5 rounded-lg border border-subtle bg-canvas text-xs font-mono text-primary"
                  />
                  {expImageUrl && (
                    <div className="w-36 h-20 rounded-lg overflow-hidden border border-subtle mt-1">
                      <img src={expImageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-muted mb-1">Hover Popup Intel / Highlights</label>
                  <input
                    type="text"
                    value={expHighlights}
                    onChange={(e) => setExpHighlights(e.target.value)}
                    placeholder="Brief description that pops up when hovered on gallery image..."
                    className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-muted mb-1">Full Summary *</label>
                  <textarea
                    rows={2}
                    required
                    value={expDesc}
                    onChange={(e) => setExpDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => { setEditingExp(null); setIsAddingNewExp(false); }}
                    className="px-3 py-2 rounded-xl border border-subtle text-xs font-mono text-muted"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingExp}
                    className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-500"
                  >
                    Save Event Log
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-2">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-4 rounded-xl border border-subtle bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-14 h-14 rounded-lg overflow-hidden border border-subtle shrink-0 bg-surface-elevated">
                    {exp.imageUrl ? (
                      <img src={exp.imageUrl} alt={exp.role} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-pixel text-xs text-muted">NO PHOTO</div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary">{exp.role}</h4>
                    <div className="text-[11px] text-muted">{exp.organization} · {exp.period}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStartEditExp(exp)}
                    className="p-2 rounded-lg border border-subtle text-xs font-mono flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  {onDeleteExperience && (
                    <button
                      type="button"
                      onClick={() => onDeleteExperience(exp.id)}
                      className="p-2 rounded-lg border border-subtle text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. EDIT FILE: comments.db */}
      {activeFileTab === 'comments.db' && (
        <div className="space-y-3">
          <h4 className="text-xs font-mono font-bold text-muted uppercase">
            MODERATE COMMENTS ({comments.length})
          </h4>

          <div className="space-y-2">
            {comments.map((comm) => (
              <div
                key={comm.id}
                className="p-4 rounded-xl border border-subtle bg-surface flex items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary">{comm.name}</span>
                    {comm.handle && <span className="text-[10px] font-mono text-muted">{comm.handle}</span>}
                  </div>
                  <p className="text-xs text-primary mt-1">"{comm.message}"</p>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteComment(comm.id)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. STATUS & DB STATS: status.sys */}
      {activeFileTab === 'status.sys' && (
        <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
          <h3 className="text-sm font-bold text-primary font-mono flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-500" />
            <span>LOCAL JSON DATABASE PERSISTENCE SPECS</span>
          </h3>
          <div className="space-y-2 text-xs font-mono text-muted">
            <div>Database File: <code className="text-primary font-bold">/data/db.json</code></div>
            <div>Profile File: <span className="text-primary">about_me.md (Synced)</span></div>
            <div>Tech Projects: <span className="text-primary">{techProjects.length}</span></div>
            <div>Arts Projects: <span className="text-primary">{artsProjects.length}</span></div>
            <div>Experience Gallery Items: <span className="text-primary">{experiences.length}</span></div>
            <div>Comments: <span className="text-primary">{comments.length}</span></div>
            <div>Tomago AI Engine: <span className="text-emerald-500 font-bold">Gemini 3.8 Flash Active</span></div>
            <div>Workspace Root: <span className="text-primary">{rootFolderName}/</span></div>
            <div>Custom Files: <span className="text-primary">{customFiles.length} files</span></div>
          </div>
        </div>
      )}

      {/* 7. WORKSPACE & CUSTOM FILES: workspace_files.sys */}
      {activeFileTab === 'workspace_files.sys' && (
        <div className="space-y-6">
          {/* Workspace Root Folder Renamer */}
          <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
            <h3 className="text-sm font-bold text-primary font-mono flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-purple-400" />
              <span>RENAME WORKSPACE ROOT FOLDER</span>
            </h3>
            <p className="text-xs text-muted">
              Rename the root directory displayed at the top of the File Explorer (default: <code className="text-primary">apc-sophia-juan</code>).
            </p>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (newWorkspaceName.trim() && onRenameRootFolder) {
                  soundEffects.success();
                  onRenameRootFolder(newWorkspaceName.trim());
                  setFolderSaveSuccess(true);
                  setTimeout(() => setFolderSaveSuccess(false), 3500);
                }
              }}
              className="space-y-3"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    required
                    value={newWorkspaceName}
                    onChange={(e) => {
                      setNewWorkspaceName(e.target.value);
                      setFolderSaveSuccess(false);
                    }}
                    placeholder="e.g. apc-sophia-juan"
                    className="w-full px-3 py-2.5 rounded-xl border border-subtle bg-canvas text-xs font-mono text-primary focus:outline-none focus:border-purple-500"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-muted font-mono">/</span>
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-mono font-bold shadow-sm transition-colors shrink-0"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>

              {folderSaveSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Changes saved! Workspace folder updated to "{newWorkspaceName.trim()}/" in File Explorer.</span>
                </div>
              )}
            </form>
          </div>

          {/* Custom Files Management */}
          <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary font-mono flex items-center gap-2">
                <FileCode className="w-4 h-4 text-cyan-400" />
                <span>USER & CUSTOM WORKSPACE FILES ({customFiles.length})</span>
              </h3>
            </div>

            {/* Create New File Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newCustomFileName.trim()) return;
                soundEffects.success();
                const parts = newCustomFileName.trim().split('.');
                const ext = parts.length > 1 ? parts.pop()! : 'txt';
                const name = parts.join('.');
                if (onAddCustomFile) {
                  onAddCustomFile({
                    name: name || 'file',
                    extension: ext,
                    content: newCustomFileContent.trim() || `# ${name}.${ext}\n\nCreated in ${rootFolderName}`
                  });
                }
                setNewCustomFileName('');
                setNewCustomFileContent('');
              }}
              className="p-4 rounded-xl border border-subtle bg-surface-elevated space-y-3"
            >
              <div className="text-xs font-bold font-mono text-primary">Add New File to Workspace</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="filename.ext (e.g. project_notes.md, plan.ts)"
                  value={newCustomFileName}
                  onChange={(e) => setNewCustomFileName(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-subtle bg-canvas text-xs font-mono text-primary focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Initial file contents..."
                value={newCustomFileContent}
                onChange={(e) => setNewCustomFileContent(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-subtle bg-canvas text-xs font-mono text-primary focus:outline-none resize-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-mono font-bold shadow-sm transition-colors"
              >
                + Add File to Explorer
              </button>
            </form>

            {/* List Existing Custom Files */}
            <div className="space-y-2 pt-2">
              {customFiles.length === 0 ? (
                <div className="text-xs text-muted font-mono italic">No custom files added yet.</div>
              ) : (
                customFiles.map((f) => (
                  <div
                    key={f.id}
                    className="p-3 rounded-xl border border-subtle bg-surface-elevated flex items-center justify-between gap-3 text-xs font-mono"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="font-bold text-primary truncate">{f.name}.{f.extension}</span>
                      <span className="text-[10px] text-muted opacity-70">({f.content.length} chars)</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {onRemoveCustomFile && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEffects.click();
                            onRemoveCustomFile(f.id);
                          }}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                          title="Delete file"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
