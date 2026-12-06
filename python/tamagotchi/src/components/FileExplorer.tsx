import React, { useState } from 'react';
import { 
  Folder, 
  FolderOpen, 
  FileCode, 
  FileText, 
  Terminal, 
  Sparkles, 
  Mail, 
  Lock, 
  Cat, 
  ChevronRight, 
  ChevronDown, 
  Cpu, 
  Palette,
  Plus,
  Trash2,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { CustomFileItem } from '../types';
import { soundEffects } from '../utils/audio';

interface FileExplorerProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  techProjectsCount: number;
  artsProjectsCount: number;
  commentsCount: number;
  isAdminLoggedIn: boolean;
  onLaunchTomagoAI: () => void;
  // Dynamic Root Folder Renaming
  rootFolderName: string;
  onRenameRootFolder: (newName: string) => void;
  // Dynamic Custom Files
  customFiles: CustomFileItem[];
  onAddCustomFile: (file: { name: string; extension: string; content: string }) => void;
  onRemoveCustomFile: (id: string) => void;
  // Mobile drawer controls
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  activeTab,
  onSelectTab,
  techProjectsCount,
  artsProjectsCount,
  commentsCount,
  isAdminLoggedIn,
  onLaunchTomagoAI,
  rootFolderName = 'apc-sophia-juan',
  onRenameRootFolder = () => {},
  customFiles = [],
  onAddCustomFile = () => {},
  onRemoveCustomFile = () => {},
  isMobileOpen = false,
  onCloseMobile
}) => {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    portfolio: true,
    projects: true,
    custom: true
  });

  // Quick add file state
  const [isAddingFile, setIsAddingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileContent, setNewFileContent] = useState('');

  const toggleFolder = (folder: string) => {
    soundEffects.click();
    setOpenFolders(prev => ({ ...prev, [folder]: !prev[folder] }));
  };

  const handleSelect = (id: string) => {
    soundEffects.click();
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const handleCreateNewFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    soundEffects.success();
    const parts = newFileName.trim().split('.');
    const ext = parts.length > 1 ? parts.pop()! : 'txt';
    const name = parts.join('.');

    onAddCustomFile({
      name: name || 'new_file',
      extension: ext,
      content: newFileContent.trim() || `# ${name}.${ext}\n\nCreated in ${rootFolderName}`
    });

    setNewFileName('');
    setNewFileContent('');
    setIsAddingFile(false);
  };

  const content = (
    <div className="space-y-0.5">
      {/* File Tree Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-subtle text-muted text-[11px] font-pixel tracking-wider uppercase">
        <span className="flex items-center gap-1.5 font-bold">
          <Terminal className="w-3.5 h-3.5" /> EXPLORER
        </span>
        <div className="flex items-center gap-1">
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="md:hidden p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 text-primary"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <span className="opacity-70 text-[10px] hidden md:inline">v2.8</span>
        </div>
      </div>

      {/* Root Node: Workspace Folder (Editable strictly in Admin) */}
      <div 
        onClick={() => toggleFolder('portfolio')}
        className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-black/5 dark:hover:bg-white/5 text-primary font-medium group cursor-pointer"
      >
        <div className="flex items-center gap-1.5 truncate flex-1">
          {openFolders.portfolio ? (
            <ChevronDown className="w-3 h-3 text-muted shrink-0" />
          ) : (
            <ChevronRight className="w-3 h-3 text-muted shrink-0" />
          )}
          {openFolders.portfolio ? (
            <FolderOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          ) : (
            <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          )}
          <span className="truncate font-mono">
            {rootFolderName}/
          </span>
        </div>

        {/* Action icons on root folder: Add file */}
        <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEffects.click();
              setIsAddingFile(!isAddingFile);
            }}
            title="Add new file"
            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 text-muted hover:text-primary"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Add File Form */}
      {isAddingFile && (
        <form onSubmit={handleCreateNewFile} className="my-2 p-2 rounded-xl bg-surface-elevated border border-subtle space-y-2">
          <div className="flex items-center justify-between text-[10px] font-pixel text-muted">
            <span>NEW FILE CREATOR</span>
            <button type="button" onClick={() => setIsAddingFile(false)}>
              <X className="w-3 h-3" />
            </button>
          </div>
          <input
            type="text"
            required
            placeholder="filename.ext (e.g. notes.md)"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            className="w-full px-2 py-1 rounded border border-subtle bg-canvas text-xs font-mono text-primary focus:outline-none"
          />
          <textarea
            rows={2}
            placeholder="File content..."
            value={newFileContent}
            onChange={(e) => setNewFileContent(e.target.value)}
            className="w-full px-2 py-1 rounded border border-subtle bg-canvas text-xs font-mono text-primary focus:outline-none resize-none"
          />
          <button
            type="submit"
            className="w-full py-1 rounded bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[11px] font-pixel font-bold"
          >
            CREATE FILE
          </button>
        </form>
      )}

      {openFolders.portfolio && (
        <div className="pl-4 space-y-0.5 border-l border-subtle/60 ml-2">
          {/* about_me.md */}
          <button
            type="button"
            onClick={() => handleSelect('about')}
            className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
              activeTab === 'about'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <FileText className="w-3.5 h-3.5 shrink-0 opacity-80" />
              <span className="truncate">about_me.md</span>
            </div>
            <span className="text-[10px] font-pixel opacity-70">APC-IT</span>
          </button>

          {/* tech_stack.json */}
          <button
            type="button"
            onClick={() => handleSelect('stack')}
            className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
              activeTab === 'stack'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <Cpu className="w-3.5 h-3.5 shrink-0 opacity-80" />
              <span className="truncate">tech_stack.json</span>
            </div>
            <span className="text-[10px] font-pixel opacity-70">GALLERY</span>
          </button>

          {/* Subfolder: projects/ (Separated Tech from Arts) */}
          <div 
            onClick={() => {
              toggleFolder('projects');
              handleSelect('projects');
            }}
            className={`flex items-center justify-between px-2 py-1.5 rounded cursor-pointer transition-colors ${
              activeTab === 'projects'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                : 'hover:bg-black/5 dark:hover:bg-white/5 text-primary'
            }`}
          >
            <div className="flex items-center gap-1.5 truncate">
              {openFolders.projects ? (
                <ChevronDown className="w-3 h-3 text-muted" />
              ) : (
                <ChevronRight className="w-3 h-3 text-muted" />
              )}
              {openFolders.projects ? (
                <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
              ) : (
                <Folder className="w-3.5 h-3.5 text-blue-400" />
              )}
              <span className="font-mono text-xs">projects/</span>
            </div>
            <span className="text-[10px] font-pixel opacity-70">
              {techProjectsCount + artsProjectsCount}
            </span>
          </div>

          {openFolders.projects && (
            <div className="pl-4 space-y-0.5 border-l border-subtle/60 ml-2">
              {/* tech_ugc.tsx */}
              <button
                type="button"
                onClick={() => handleSelect('tech-projects')}
                className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                  activeTab === 'tech-projects'
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                    : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <FileCode className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                  <span className="truncate">tech_ugc.tsx</span>
                </div>
              </button>

              {/* digital_arts.tsx */}
              <button
                type="button"
                onClick={() => handleSelect('arts-projects')}
                className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                  activeTab === 'arts-projects'
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                    : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Palette className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                  <span className="truncate">digital_arts.tsx</span>
                </div>
              </button>
            </div>
          )}

          {/* experience.log */}
          <button
            type="button"
            onClick={() => handleSelect('experience')}
            className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
              activeTab === 'experience'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <Sparkles className="w-3.5 h-3.5 shrink-0 text-amber-400" />
              <span className="truncate">experience.log</span>
            </div>
            <span className="text-[10px] font-pixel opacity-70">GALLERY</span>
          </button>

          {/* reachout.tsx */}
          <button
            type="button"
            onClick={() => handleSelect('reachout')}
            className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
              activeTab === 'reachout' || activeTab === 'community-contact'
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <Mail className="w-3.5 h-3.5 shrink-0 text-pink-400" />
              <span className="truncate">reachout.tsx</span>
            </div>
          </button>

          {/* User Custom Added Files */}
          {customFiles.length > 0 && (
            <div className="pt-1">
              {customFiles.map((f) => (
                <div
                  key={f.id}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors group ${
                    activeTab === `custom-${f.id}`
                      ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                      : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(`custom-${f.id}`)}
                    className="flex items-center gap-2 truncate flex-1"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 shrink-0 text-indigo-400" />
                    <span className="truncate">{f.name}.{f.extension}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEffects.click();
                      onRemoveCustomFile(f.id);
                    }}
                    title="Remove file"
                    className="p-1 rounded opacity-0 group-hover:opacity-100 hover:text-red-500 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* ONE UNIFIED BUTTON FOR TOMAGO & AI CHATBOT */}
          <button
            type="button"
            onClick={() => {
              soundEffects.meow();
              onLaunchTomagoAI();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 font-bold"
          >
            <div className="flex items-center gap-2 truncate">
              <Cat className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
              <span className="truncate font-pixel text-xs">tomago_ai.ts</span>
            </div>
            <span className="text-[10px] font-pixel">OPEN</span>
          </button>

          {/* admin_cms.auth - Only visible when toggled via Ctrl+Shift+A or secret chat command */}
          {(isAdminLoggedIn || activeTab === 'admin') && (
            <button
              type="button"
              onClick={() => handleSelect('admin')}
              className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                activeTab === 'admin'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold'
                  : 'text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Lock className={`w-3.5 h-3.5 shrink-0 ${isAdminLoggedIn ? 'text-emerald-500' : 'opacity-80'}`} />
                <span className="truncate">admin_cms.auth</span>
              </div>
              <span className="text-[10px] font-pixel opacity-70">
                {isAdminLoggedIn ? 'ACTIVE' : 'KEY'}
              </span>
            </button>
          )}
        </div>
      )}

    </div>
  );

  return (
    <>
      {/* Desktop Persistent Left Sidebar */}
      <aside 
        className="hidden md:block w-64 lg:w-72 shrink-0 border-r md:min-h-[calc(100vh-3.5rem)] p-3 font-mono-code text-xs select-none transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
      >
        {content}
      </aside>

      {/* Mobile Pop-Up Drawer (Left Side with Backdrop) */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-fadeIn"
          />
          {/* Drawer Panel on the Left Side */}
          <div 
            className="relative w-72 max-w-[85vw] h-full p-4 overflow-y-auto border-r shadow-2xl z-10 animate-slideRight font-mono-code text-xs"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)'
            }}
          >
            {content}
          </div>
        </div>
      )}
    </>
  );
};
