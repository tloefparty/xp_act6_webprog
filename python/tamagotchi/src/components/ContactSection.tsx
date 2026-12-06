import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  ExternalLink, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  MessageSquare,
  Clock
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/initialData';
import { soundEffects } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = () => {
    soundEffects.success();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSending(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });

      if (res.ok) {
        soundEffects.success();
        setStatusMessage(`Thank you, ${name}! Your message was successfully recorded and dispatched to Sophia Ysabel M. Juan at ${PERSONAL_INFO.email}.`);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        // Fallback mailto
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Sophia,\n\nFrom: ${name} (${email})\n\n${message}`)}`;
      }
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Sophia,\n\nFrom: ${name} (${email})\n\n${message}`)}`;
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1 font-mono">
          <span>COMMUNICATIONS</span>
          <span aria-hidden="true">·</span>
          <span>DIRECT DISPATCH</span>
          <span aria-hidden="true">·</span>
          <span>METRO MANILA, PH</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Contact & Collaboration
        </h1>
        <p className="mt-2 text-sm text-muted max-w-2xl leading-relaxed">
          Have an internship opportunity, collegiate hackathon invitation, UGC project, or front-end engineering question? Send a message directly to Sophia Ysabel M. Juan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Dispatch Form */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-subtle bg-surface space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-subtle">
            <h2 className="text-xs font-pixel font-bold tracking-wider text-muted uppercase flex items-center gap-1.5">
              <Mail className="w-4 h-4" /> DISPATCH INBOX MESSAGE
            </h2>
            <span className="text-[10px] font-mono text-muted">
              TARGET: {PERSONAL_INFO.email}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">
                  Your Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. jane@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-1">
                Subject
              </label>
              <input
                type="text"
                placeholder="e.g. Internship Inquiry / UGC Project / Portfolio Feedback"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-1">
                Message *
              </label>
              <textarea
                required
                rows={5}
                placeholder="Write your note, project requirements, or inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-subtle bg-canvas text-xs text-primary focus:outline-none focus:border-strong transition-colors resize-none"
              />
            </div>

            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMessage}</span>
              </motion.div>
            )}

            <div className="flex items-center justify-between pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-xs font-mono text-muted hover:text-primary hover:underline flex items-center gap-1"
              >
                <span>Or open native email client</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <button
                type="submit"
                disabled={isSending || !name.trim() || !email.trim() || !message.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold shadow hover:opacity-90 disabled:opacity-40 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSending ? 'DISPATCHING...' : 'DISPATCH MESSAGE'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Contact Metadata & Quick Links */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl border border-subtle bg-surface space-y-4">
            <div className="text-xs font-pixel font-bold tracking-wider text-muted uppercase pb-2 border-b border-subtle">
              DIRECT REACH CHANNELS
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-[11px] font-mono text-muted block mb-1">
                  OFFICIAL EMAIL:
                </span>
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-subtle bg-canvas">
                  <span className="font-mono text-xs text-primary font-bold">
                    {PERSONAL_INFO.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/5 text-muted hover:text-primary transition-colors"
                    title="Copy Email"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono text-muted block mb-1">
                  CURRENT INSTITUTION:
                </span>
                <div className="p-2.5 rounded-xl border border-subtle bg-canvas text-xs space-y-1">
                  <div className="font-bold text-primary flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                    <span>Asia Pacific College (APC)</span>
                  </div>
                  <div className="text-muted text-[11px]">
                    BS in Information Technology (Year 2)
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono text-muted block mb-1">
                  LOCATION & TIMEZONE:
                </span>
                <div className="p-2.5 rounded-xl border border-subtle bg-canvas text-xs text-muted flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>Makati City, Metro Manila, Philippines (UTC+8)</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono text-muted block mb-1">
                  TYPICAL RESPONSE TIME:
                </span>
                <div className="p-2.5 rounded-xl border border-subtle bg-canvas text-xs text-muted flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Within 24 hours for academic & recruitment inquiries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
