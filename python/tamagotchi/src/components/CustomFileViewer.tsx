import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileCode, 
  FileText, 
  Save, 
  Trash2, 
  Check, 
  Clock, 
  FileSpreadsheet,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { CustomFileItem } from '../types';
import { soundEffects } from '../utils/audio';

interface CustomFileViewerProps {
  file: CustomFileItem;
  rootFolderName: string;
  onUpdateContent: (id: string, newContent: string) => void;
  onDeleteFile: (id: string) => void;
  onBack: () => void;
}

export const CustomFileViewer: React.FC<CustomFileViewerProps> = ({
  file,
  rootFolderName,
  onUpdateContent,
  onDeleteFile,
  onBack
}) => {
  const [content, setContent] = useState(file.content);
  const [isSaved, setIsSaved] = useState(false);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');

  const lines = content.split('\n');
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  const handleSave = () => {
    soundEffects.success();
    onUpdateContent(file.id, content);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleDelete = () => {
    soundEffects.click();
    if (window.confirm(`Are you sure you want to remove "${file.name}.${file.extension}" from ${rootFolderName}?`)) {
      onDeleteFile(file.id);
      onBack();
    }
  };

  const getFileIcon = () => {
    switch (file.extension) {
      case 'ts':
      case 'tsx':
      case 'js':
      case 'jsx':
      case 'json':
      case 'html':
      case 'css':
        return <FileCode className="w-5 h-5 text-cyan-400" />;
      case 'csv':
      case 'xlsx':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-400" />;
      default:
        return <FileText className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-subtle">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-muted">
            <button 
              type="button" 
              onClick={onBack}
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{rootFolderName}</span>
            </button>
            <span>/</span>
            <span className="text-primary font-semibold">{file.name}.{file.extension}</span>
          </div>
          <div className="flex items-center gap-3">
            {getFileIcon()}
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-primary font-mono">
              {file.name}.{file.extension}
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-pixel uppercase bg-black/5 dark:bg-white/10 text-muted">
              {file.extension.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-subtle p-0.5 bg-surface text-xs font-mono">
            <button
              type="button"
              onClick={() => { soundEffects.click(); setViewMode('edit'); }}
              className={`px-3 py-1 rounded-md transition-colors ${
                viewMode === 'edit'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold'
                  : 'text-muted hover:text-primary'
              }`}
            >
              Editor
            </button>
            <button
              type="button"
              onClick={() => { soundEffects.click(); setViewMode('preview'); }}
              className={`px-3 py-1 rounded-md transition-colors ${
                viewMode === 'preview'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold'
                  : 'text-muted hover:text-primary'
              }`}
            >
              Preview
            </button>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-semibold shadow-sm transition-colors"
          >
            {isSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSaved ? 'SAVED' : 'SAVE'}</span>
          </motion.button>

          <button
            type="button"
            onClick={handleDelete}
            title="Delete this file"
            className="p-2 rounded-lg border border-subtle text-muted hover:text-red-500 hover:border-red-500/50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor or Preview Canvas */}
      <div className="rounded-2xl border border-subtle bg-surface-elevated overflow-hidden shadow-sm">
        {/* Editor Titlebar */}
        <div className="px-4 py-2 border-b border-subtle bg-black/5 dark:bg-white/5 flex items-center justify-between text-xs font-mono text-muted">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block" />
            <span className="ml-2 font-pixel text-[10px]">WORKSPACE BUFFER</span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span>{lines.length} lines</span>
            <span>{wordCount} words</span>
            <span>{charCount} chars</span>
            <span>UTF-8</span>
          </div>
        </div>

        {/* Content Body */}
        {viewMode === 'edit' ? (
          <div className="flex min-h-[360px] font-mono text-xs sm:text-sm">
            {/* Gutter / Line Numbers */}
            <div className="py-4 px-3 select-none text-right text-muted opacity-40 bg-black/5 dark:bg-white/5 border-r border-subtle font-mono text-xs space-y-1">
              {lines.map((_, idx) => (
                <div key={idx} className="leading-6">
                  {idx + 1}
                </div>
              ))}
            </div>
            {/* Raw Textarea */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="flex-1 p-4 bg-transparent text-primary font-mono text-xs sm:text-sm leading-6 focus:outline-none resize-none min-h-[360px]"
              placeholder="Start typing your file content..."
              spellCheck={false}
            />
          </div>
        ) : (
          <div className="p-6 min-h-[360px] prose dark:prose-invert max-w-none text-sm leading-relaxed font-sans">
            {file.extension === 'md' ? (
              <div className="space-y-3 font-mono text-xs sm:text-sm">
                {lines.map((line, i) => {
                  if (line.startsWith('# ')) return <h1 key={i} className="text-xl font-bold text-primary font-sans">{line.replace('# ', '')}</h1>;
                  if (line.startsWith('## ')) return <h2 key={i} className="text-lg font-bold text-primary font-sans mt-3">{line.replace('## ', '')}</h2>;
                  if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-primary">{line.replace('- ', '')}</li>;
                  return <p key={i} className="text-muted leading-relaxed">{line || <br />}</p>;
                })}
              </div>
            ) : (
              <pre className="font-mono text-xs sm:text-sm bg-black/5 dark:bg-white/5 p-4 rounded-xl overflow-x-auto text-primary">
                {content}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* Helper Footer Tips */}
      <div className="p-4 rounded-xl border border-subtle bg-surface flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted font-mono">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span>Changes are saved to local workspace & synced to session.</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="hover:text-primary transition-colors"
          >
            ← Return to Overview
          </button>
        </div>
      </div>
    </div>
  );
};
