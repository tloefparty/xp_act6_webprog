import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  Trash2, 
  Cat, 
  Sparkles, 
  User, 
  Clock,
  CheckCircle2,
  Plus,
  X
} from 'lucide-react';
import { Comment } from '../types';
import { soundEffects } from '../utils/audio';

interface CommentsSectionProps {
  comments: Comment[];
  onAddComment: (comment: { name: string; handle?: string; avatarSeed: string; message: string }) => Promise<void>;
  onDeleteComment?: (id: string) => void;
  isAdminLoggedIn: boolean;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({
  comments,
  onAddComment,
  onDeleteComment,
  isAdminLoggedIn
}) => {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [message, setMessage] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('cat');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [isAddingComment, setIsAddingComment] = useState(false);

  const avatars = [
    { id: 'cat', label: 'Pixel Cat', icon: '🐱' },
    { id: 'ram', label: 'APC Ram', icon: '🐏' },
    { id: 'code', label: 'Dev Pixel', icon: '👾' },
    { id: 'star', label: 'Sparkle', icon: '✨' },
    { id: 'heart', label: 'Love', icon: '💖' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    soundEffects.success();
    try {
      await onAddComment({
        name: name.trim(),
        handle: handle.trim() ? handle.trim() : undefined,
        avatarSeed: selectedAvatar,
        message: message.trim()
      });
      setMessage('');
      setSuccessMessage(true);
      setTimeout(() => {
        setSuccessMessage(false);
        setIsAddingComment(false);
      }, 1800);
    } catch {
      // handled
    } finally {
      setIsSubmitting(false);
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
          <span>COMMUNITY</span>
          <span aria-hidden="true">·</span>
          <span>PUBLIC COMMENTS</span>
          <span aria-hidden="true">·</span>
          <span>MANILA, PH</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Visitor Comments & Feedback
        </h1>
        <p className="mt-2 text-sm text-muted max-w-2xl leading-relaxed">
          Leave a comment for Sophia Ysabel M. Juan! Share feedback on her projects, send encouragement for her Asia Pacific College studies, or say hi to Pixel Tomago.
        </p>
      </div>

      {/* Comment Toggle Bar */}
      <div className="p-4 sm:p-5 rounded-2xl border border-subtle bg-surface space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-pixel font-bold tracking-wider text-muted uppercase flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-amber-500" /> COMMUNITY COMMENTS
          </span>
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

        {/* Comment Submission Form (Toggled by Button) */}
        <AnimatePresence>
          {isAddingComment && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden pt-2"
            >

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-muted mb-1">
                Your Name / Handle *
              </label>
              <input
                type="text"
                required
                maxLength={50}
                placeholder="e.g. Fellow APCian, Recruiter, Designer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-muted mb-1">
                Affiliation or Social Handle (Optional)
              </label>
              <input
                type="text"
                maxLength={40}
                placeholder="e.g. @dev_handle or APC Senior"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
              />
            </div>
          </div>

          {/* Avatar selector */}
          <div>
            <label className="block text-xs font-mono text-muted mb-1.5">
              Select Pixel Avatar:
            </label>
            <div className="flex items-center gap-2">
              {avatars.map((av) => (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => {
                    soundEffects.click();
                    setSelectedAvatar(av.id);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                    selectedAvatar === av.id
                      ? 'border-strong bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                      : 'border-subtle bg-canvas text-muted hover:text-primary'
                  }`}
                >
                  <span className="text-sm">{av.icon}</span>
                  <span className="hidden sm:inline text-[11px]">{av.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div>
            <label className="block text-xs font-mono text-muted mb-1">
              Your Message *
            </label>
            <textarea
              required
              rows={3}
              maxLength={300}
              placeholder="Write an encouraging note or review Sophia's portfolio..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors resize-none"
            />
            <div className="flex justify-between items-center text-[10px] font-mono text-muted mt-1">
              <span>Markdown emoji allowed</span>
              <span>{message.length} / 300</span>
            </div>
          </div>

            {/* Submit button */}
            <div className="flex items-center justify-between pt-2">
              {successMessage ? (
                <span className="text-xs font-pixel text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> COMMENT POSTED!
                </span>
              ) : <div />}

              <button
                type="submit"
                disabled={isSubmitting || !name.trim() || !message.trim()}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold shadow hover:opacity-90 disabled:opacity-40 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'POSTING...' : 'POST COMMENT'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  </div>

      {/* Public Board Entries */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-primary font-mono flex items-center justify-between pb-2 border-b border-subtle">
          <span>ENTRIES BOARD</span>
          <span className="text-xs font-normal text-muted">CHRONOLOGICAL</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {comments.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl border border-subtle bg-surface hover:border-strong transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-subtle flex items-center justify-center text-sm shadow-sm">
                      {entry.avatarSeed === 'ram' ? '🐏' : entry.avatarSeed === 'code' ? '👾' : entry.avatarSeed === 'star' ? '✨' : entry.avatarSeed === 'heart' ? '💖' : '🐱'}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-primary">
                        {entry.name}
                      </h4>
                      {entry.handle && (
                        <div className="text-[10px] font-mono text-muted">
                          {entry.handle}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Admin moderation delete button */}
                  {isAdminLoggedIn && onDeleteComment && (
                    <button
                      type="button"
                      onClick={() => onDeleteComment(entry.id)}
                      className="p-1 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                      title="Delete comment (Admin)"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-primary leading-relaxed pt-1">
                  "{entry.message}"
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-subtle/50 flex items-center justify-between text-[10px] font-mono text-muted">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {formatTimestamp(entry.timestamp)}
                </span>
                <span className="font-pixel text-emerald-600 dark:text-emerald-400">
                  VERIFIED GUEST
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
