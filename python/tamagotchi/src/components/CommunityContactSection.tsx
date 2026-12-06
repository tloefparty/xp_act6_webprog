import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  MessageSquare, 
  Clock, 
  Sparkles, 
  User, 
  Trash2, 
  CheckCircle2, 
  ExternalLink,
  MapPin,
  GraduationCap,
  Plus,
  X
} from 'lucide-react';
import { Comment, ProfileInfo } from '../types';
import { soundEffects } from '../utils/audio';

interface CommunityContactSectionProps {
  profile: ProfileInfo;
  comments: Comment[];
  onAddComment: (comment: { name: string; handle?: string; avatarSeed: string; message: string }) => Promise<void>;
  onDeleteComment?: (id: string) => void;
  isAdminLoggedIn: boolean;
}

export const CommunityContactSection: React.FC<CommunityContactSectionProps> = ({
  profile,
  comments,
  onAddComment,
  onDeleteComment,
  isAdminLoggedIn
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'both' | 'contact' | 'comments'>('both');

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Comments Form State & Toggle
  const [commentName, setCommentName] = useState('');
  const [commentHandle, setCommentHandle] = useState('');
  const [commentMessage, setCommentMessage] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('cat');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [commentSuccess, setCommentSuccess] = useState(false);
  const [isAddingComment, setIsAddingComment] = useState(false);

  const avatars = [
    { id: 'cat', label: 'Pixel Cat', icon: '🐱' },
    { id: 'ram', label: 'APC Ram', icon: '🐏' },
    { id: 'code', label: 'Dev Pixel', icon: '👾' },
    { id: 'star', label: 'Sparkle', icon: '✨' },
    { id: 'heart', label: 'Love', icon: '💖' },
  ];

  const handleCopyEmail = () => {
    soundEffects.success();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setIsSendingContact(true);
    setContactSuccess(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          subject: contactSubject,
          message: contactMessage
        })
      });

      if (res.ok) {
        soundEffects.success();
        setContactSuccess(`Message dispatched to Sophia at ${profile.email}!`);
        setContactName('');
        setContactEmail('');
        setContactSubject('');
        setContactMessage('');
      } else {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(contactSubject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Sophia,\n\nFrom: ${contactName} (${contactEmail})\n\n${contactMessage}`)}`;
      }
    } catch {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(contactSubject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Sophia,\n\nFrom: ${contactName} (${contactEmail})\n\n${contactMessage}`)}`;
    } finally {
      setIsSendingContact(false);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentMessage.trim()) return;

    setIsSubmittingComment(true);
    soundEffects.success();
    try {
      await onAddComment({
        name: commentName.trim(),
        handle: commentHandle.trim() ? commentHandle.trim() : undefined,
        avatarSeed: selectedAvatar,
        message: commentMessage.trim()
      });
      setCommentMessage('');
      setCommentSuccess(true);
      setTimeout(() => {
        setCommentSuccess(false);
        setIsAddingComment(false);
      }, 1800);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const formatTimestamp = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1 font-mono">
          <span>COMMUNICATIONS & REACHOUT</span>
          <span aria-hidden="true">·</span>
          <span>DIRECT DISPATCH & PUBLIC COMMENTS</span>
          <span aria-hidden="true">·</span>
          <span>MANILA, PH</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Reachout & Community Board
        </h1>
        <p className="mt-2 text-sm text-muted max-w-2xl leading-relaxed">
          Send a private direct dispatch to Sophia Ysabel M. Juan at <span className="font-mono text-primary font-semibold">{profile.email}</span>, or leave an encouraging public comment.
        </p>
      </div>

      {/* Segmented Filter */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface border border-subtle w-fit">
        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveSubTab('both'); }}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            activeSubTab === 'both'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          All (Combined View)
        </button>
        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveSubTab('contact'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            activeSubTab === 'contact'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Direct Contact</span>
        </button>
        <button
          type="button"
          onClick={() => { soundEffects.click(); setActiveSubTab('comments'); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            activeSubTab === 'comments'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
              : 'text-muted hover:text-primary'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Comments</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Contact Form Column */}
        {(activeSubTab === 'both' || activeSubTab === 'contact') && (
          <div className={`${activeSubTab === 'both' ? 'lg:col-span-6' : 'lg:col-span-8'} p-6 rounded-2xl border border-subtle bg-surface space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b border-subtle">
              <h2 className="text-xs font-pixel font-bold tracking-wider text-muted uppercase flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-emerald-500" /> DIRECT DISPATCH
              </h2>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-[11px] font-mono text-muted hover:text-primary flex items-center gap-1"
                title="Copy email"
              >
                {copiedEmail ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{profile.email}</span>
              </button>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Recruiter, Fellow Student, Collaborator"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-muted mb-1">Your Email *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. you@organization.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-muted mb-1">Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Internship Inquiry / UGC Project / Collegiate Hackathon"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-muted mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Write your note or opportunity..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors resize-none"
                />
              </div>

              {contactSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{contactSuccess}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-xs font-mono text-muted hover:underline flex items-center gap-1"
                >
                  <span>Native email</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  type="submit"
                  disabled={isSendingContact || !contactName.trim() || !contactEmail.trim() || !contactMessage.trim()}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90 disabled:opacity-40 transition-all shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSendingContact ? 'SENDING...' : 'DISPATCH MESSAGE'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Public Comments Column */}
        {(activeSubTab === 'both' || activeSubTab === 'comments') && (
          <div className={`${activeSubTab === 'both' ? 'lg:col-span-6' : 'lg:col-span-8'} p-6 rounded-2xl border border-subtle bg-surface space-y-5`}>
            <div className="flex items-center justify-between pb-3 border-b border-subtle gap-2">
              <h2 className="text-xs font-pixel font-bold tracking-wider text-muted uppercase flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-amber-500" /> COMMENTS
              </h2>
              <button
                type="button"
                onClick={() => {
                  soundEffects.click();
                  setIsAddingComment(!isAddingComment);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                  isAddingComment
                    ? 'bg-black/10 dark:bg-white/10 text-muted hover:text-primary'
                    : 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm hover:opacity-90'
                }`}
              >
                {isAddingComment ? (
                  <>
                    <X className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Comment</span>
                  </>
                )}
              </button>
            </div>

            {/* Comment Form (Toggled by Button) */}
            <AnimatePresence>
              {isAddingComment && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <form onSubmit={handleCommentSubmit} className="p-4 rounded-xl border border-subtle bg-surface-elevated space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-pixel text-muted">
                      <span>WRITE A COMMENT</span>
                      <button
                        type="button"
                        onClick={() => setIsAddingComment(false)}
                        className="p-1 hover:text-primary"
                        title="Close form"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Handle or APC Cohort"
                        value={commentHandle}
                        onChange={(e) => setCommentHandle(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none"
                      />
                    </div>

                    {/* Avatar Selector */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                      <span className="text-[10px] font-mono text-muted mr-1">Avatar:</span>
                      {avatars.map((av) => (
                        <button
                          key={av.id}
                          type="button"
                          onClick={() => { soundEffects.click(); setSelectedAvatar(av.id); }}
                          className={`px-2 py-1 rounded-lg border text-xs transition-all ${
                            selectedAvatar === av.id
                              ? 'border-strong bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                              : 'border-subtle bg-canvas text-muted hover:text-primary'
                          }`}
                        >
                          <span>{av.icon}</span>
                        </button>
                      ))}
                    </div>

                    <textarea
                      required
                      rows={2}
                      maxLength={300}
                      placeholder="Leave an encouraging comment for Sophia..."
                      value={commentMessage}
                      onChange={(e) => setCommentMessage(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none resize-none"
                    />

                    <div className="flex items-center justify-between pt-1">
                      {commentSuccess ? (
                        <span className="text-xs font-pixel text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> COMMENT POSTED!
                        </span>
                      ) : <div />}

                      <button
                        type="submit"
                        disabled={isSubmittingComment || !commentName.trim() || !commentMessage.trim()}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90 disabled:opacity-40 shadow"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmittingComment ? 'POSTING...' : 'POST COMMENT'}</span>
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Public Comments Stream */}
            <div className="pt-3 border-t border-subtle space-y-3 max-h-96 overflow-y-auto pr-1">
              {comments.map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl border border-subtle bg-surface-elevated flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">
                        {entry.avatarSeed === 'ram' ? '🐏' : entry.avatarSeed === 'code' ? '👾' : entry.avatarSeed === 'star' ? '✨' : entry.avatarSeed === 'heart' ? '💖' : '🐱'}
                      </span>
                      <span className="text-xs font-bold text-primary">{entry.name}</span>
                      {entry.handle && <span className="text-[10px] font-mono text-muted">{entry.handle}</span>}
                    </div>
                    <p className="text-xs text-primary leading-relaxed">
                      "{entry.message}"
                    </p>
                    <div className="text-[10px] font-mono text-muted flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" /> {formatTimestamp(entry.timestamp)}
                    </div>
                  </div>

                  {isAdminLoggedIn && onDeleteComment && (
                    <button
                      type="button"
                      onClick={() => onDeleteComment(entry.id)}
                      className="p-1 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                      title="Moderate Comment (Admin)"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
