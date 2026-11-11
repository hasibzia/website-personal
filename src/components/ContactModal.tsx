import React, { useState, useEffect } from 'react';
import { X, Mail, Copy, Check, ExternalLink, Linkedin, Instagram, Github, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderMessage.trim()) return;

    const subject = encodeURIComponent(senderSubject || `Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(`From: ${senderName} (${senderEmail})\n\nMessage:\n${senderMessage}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg rounded-2xl bg-neutral-950 border border-white/30 shadow-[0_25px_70px_rgba(0,0,0,0.98)] p-6 sm:p-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Rim Gloss Light */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-xs font-bold text-white uppercase tracking-widest mb-1">
          Direct Inquiries
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
          Get in Touch
        </h2>
        
        {PERSONAL_INFO.bio ? (
          <p className="text-xs sm:text-sm text-neutral-100 leading-relaxed font-normal mb-6">
            {PERSONAL_INFO.bio}
          </p>
        ) : null}

        {/* Primary Email Card with 1-Click Copy */}
        <div className="p-4 rounded-xl glass-card-pop mb-6">
          <div className="text-xs font-semibold text-white/80 mb-1">Direct Email Address</div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-sm sm:text-base text-white select-all font-bold truncate">
              {PERSONAL_INFO.email}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg transition-colors cursor-pointer shadow-sm"
                title="Copy email to clipboard"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-white" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-1.5 text-white bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg transition-colors"
                title="Open mail application"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Social Accounts Strip */}
        <div className="mb-6">
          <div className="text-xs font-bold text-white mb-2">Connect & Follow</div>
          <div className="grid grid-cols-3 gap-2">
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-xs font-bold text-white transition-colors"
            >
              <Linkedin className="w-4 h-4 text-white" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PERSONAL_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-xs font-bold text-white transition-colors"
            >
              <Instagram className="w-4 h-4 text-white" />
              <span>Instagram</span>
            </a>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-xs font-bold text-white transition-colors"
            >
              <Github className="w-4 h-4 text-white" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Quick Direct Note Form */}
        <form onSubmit={handleSendMessage} className="space-y-3">
          <div className="text-xs font-bold text-white">Send a Quick Note</div>
          
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Your Name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/50"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/50"
            />
          </div>

          <input
            type="text"
            placeholder="Subject / Topic"
            value={senderSubject}
            onChange={(e) => setSenderSubject(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/50"
          />

          <textarea
            placeholder="Your message, project proposal, or inquiry..."
            rows={3}
            required
            value={senderMessage}
            onChange={(e) => setSenderMessage(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/50 resize-none"
          />

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-100 text-black font-extrabold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[0_2px_15px_rgba(255,255,255,0.2)]"
          >
            {messageSent ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Launching Mail Client...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch Message</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
