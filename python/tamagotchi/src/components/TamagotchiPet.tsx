import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Utensils, 
  Sparkles, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  X, 
  Minimize2, 
  Maximize2,
  Move,
  RotateCcw,
  MessageSquare,
  Bot,
  Send,
  HelpCircle,
  Cat
} from 'lucide-react';
import { TamagotchiStats, ChatMessage } from '../types';
import { soundEffects } from '../utils/audio';
import { sendGeminiMessage } from '../utils/ai';

const GEMINI_API_KEY =
  (import.meta as any).env?.VITE_GEMINI_API_KEY ||
  (import.meta as any).env?.GEMINI_API_KEY ||
  (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '') ||
  '';

interface TamagotchiPetProps {
  stats: TamagotchiStats;
  onUpdateStats: (updater: (prev: TamagotchiStats) => TamagotchiStats) => void;
  isOpen: boolean;
  onClose: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  deviceMode?: 'pet' | 'chat';
  onSetDeviceMode?: (mode: 'pet' | 'chat') => void;
  onToggleAdmin?: () => void;
}

let chatMsgCounter = 0;

export const TamagotchiPet: React.FC<TamagotchiPetProps> = ({
  stats,
  onUpdateStats,
  isOpen,
  onClose,
  audioEnabled,
  onToggleAudio,
  deviceMode: externalDeviceMode,
  onSetDeviceMode,
  onToggleAdmin
}) => {
  const [internalMode, setInternalMode] = useState<'pet' | 'chat'>('pet');
  const activeMode = externalDeviceMode !== undefined ? externalDeviceMode : internalMode;

  const setMode = (mode: 'pet' | 'chat') => {
    soundEffects.click();
    if (onSetDeviceMode) onSetDeviceMode(mode);
    setInternalMode(mode);
  };

  const [reaction, setReaction] = useState<'idle' | 'happy' | 'eating' | 'playing' | 'sleeping' | 'purring' | 'talking'>('idle');
  const [reactionBubble, setReactionBubble] = useState<string | null>(null);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [blink, setBlink] = useState<boolean>(false);
  const reactionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Chatbot State integrated directly into Pixel Tomago
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text: "Meow! *purrs* I'm Tomago-AI! Ask me anything about Sophia Ysabel M. Juan at Asia Pacific College, her projects, or email sophiaysabeljuan@gmail.com!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Tell me about Sophia",
    "APC IT Program",
    "Featured Projects",
    "How to contact Sophia?"
  ];

  // Eye blinking loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (!stats.isSleeping) {
        setBlink(true);
        setTimeout(() => setBlink(false), 220);
      }
    }, 3600);
    return () => clearInterval(blinkInterval);
  }, [stats.isSleeping]);

  // Gentle needs decay over time (clamped between 0 and 100)
  useEffect(() => {
    const decayInterval = setInterval(() => {
      onUpdateStats(prev => {
        let newHunger = prev.hunger;
        let newEnergy = prev.energy;
        let newHappiness = prev.happiness;

        if (prev.isSleeping) {
          newEnergy = Math.min(100, newEnergy + 2);
          newHunger = Math.max(0, newHunger - 0.5);
        } else {
          newHunger = Math.max(0, newHunger - 0.8);
          newEnergy = Math.max(0, newEnergy - 0.5);
          if (newHunger < 30 || newEnergy < 25) {
            newHappiness = Math.max(0, newHappiness - 1);
          }
        }

        let mood: TamagotchiStats['mood'] = 'happy';
        if (prev.isSleeping) mood = 'sleepy';
        else if (newHunger < 30) mood = 'hungry';
        else if (newHappiness > 85) mood = 'ecstatic';
        else if (newHappiness > 60) mood = 'playful';

        return {
          ...prev,
          hunger: Math.round(newHunger * 10) / 10,
          energy: Math.round(newEnergy * 10) / 10,
          happiness: Math.round(newHappiness * 10) / 10,
          mood
        };
      });
    }, 15000);

    return () => clearInterval(decayInterval);
  }, [onUpdateStats]);

  // Auto-scroll chat inside LCD
  useEffect(() => {
    if (activeMode === 'chat') {
      chatScrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatLoading, activeMode]);

  const triggerReaction = useCallback((type: 'happy' | 'eating' | 'playing' | 'purring' | 'talking', bubble: string, duration = 2400) => {
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    setReaction(type);
    setReactionBubble(bubble);

    reactionTimerRef.current = setTimeout(() => {
      setReaction('idle');
      setReactionBubble(null);
    }, duration);
  }, []);

  // Click on the cat mascot directly -> Reaction animation!
  const handlePetCat = () => {
    if (stats.isSleeping) {
      soundEffects.sleep();
      triggerReaction('purring', 'Zzz... *snore* 💤', 1800);
      return;
    }

    soundEffects.meow();
    onUpdateStats(prev => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 8),
      mood: 'ecstatic'
    }));
    triggerReaction('purring', 'Purrr! 💚 Meow! ✨', 2200);
  };

  // Action: FEED (+Hunger, +Happiness, Clamped 0-100)
  const handleFeed = () => {
    if (stats.isSleeping) {
      triggerReaction('purring', 'Asleep right now! 💤', 1500);
      return;
    }

    if (stats.hunger >= 98) {
      soundEffects.click();
      triggerReaction('happy', "I'm stuffed full! 🐟", 1800);
      return;
    }

    soundEffects.feed();
    onUpdateStats(prev => ({
      ...prev,
      hunger: Math.min(100, prev.hunger + 25),
      happiness: Math.min(100, prev.happiness + 6),
      energy: Math.min(100, prev.energy + 2),
      lastFed: Date.now(),
      mood: 'happy'
    }));

    triggerReaction('eating', 'Nom nom nom! 🐟', 2200);
  };

  // Action: PLAY (+Happiness, -Hunger, -Energy, Clamped 0-100)
  const handlePlay = () => {
    if (stats.isSleeping) {
      triggerReaction('purring', 'Shh... nap time! 💤', 1500);
      return;
    }

    if (stats.energy < 15) {
      soundEffects.click();
      triggerReaction('happy', 'Too tired to play... 🥱', 1800);
      return;
    }

    soundEffects.play();
    onUpdateStats(prev => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 28),
      hunger: Math.max(0, prev.hunger - 12),
      energy: Math.max(0, prev.energy - 14),
      lastPlayed: Date.now(),
      mood: 'playful'
    }));

    triggerReaction('playing', 'Wheee! So fun! 🧶✨', 2400);
  };

  // Action: SLEEP (+Energy, Clamped 0-100)
  const handleSleepToggle = () => {
    soundEffects.sleep();
    onUpdateStats(prev => {
      const willSleep = !prev.isSleeping;
      return {
        ...prev,
        isSleeping: willSleep,
        energy: willSleep ? Math.min(100, prev.energy + 20) : prev.energy,
        lastSlept: Date.now(),
        mood: willSleep ? 'sleepy' : 'happy'
      };
    });

    if (!stats.isSleeping) {
      triggerReaction('purring', 'Nap time... Zzz 🌙', 2500);
    } else {
      triggerReaction('happy', 'Yawn! Good morning! ☀️', 2000);
    }
  };

  // Action: Reset stats to 100
  const handleResetStats = () => {
    soundEffects.success();
    onUpdateStats(() => ({
      happiness: 95,
      hunger: 90,
      energy: 95,
      level: 2,
      lastFed: Date.now(),
      lastPlayed: Date.now(),
      lastSlept: Date.now(),
      isSleeping: false,
      mood: 'happy'
    }));
    triggerReaction('happy', 'Reset & refreshed! 💚', 1800);
  };

  // AI Chat message dispatch
  const handleSendChatMessage = async (presetText?: string) => {
    const rawText = (presetText || chatInput).trim();
    if (!rawText || isChatLoading) return;

    soundEffects.click();
    const userMsg: ChatMessage = {
      id: `user-${++chatMsgCounter}-${Date.now()}`,
      sender: 'user',
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Secret Admin Trigger: "admin juiceyo uwu"
    const normalized = rawText.toLowerCase().replace(/\s+/g, ' ');
    if (normalized === 'admin juiceyo uwu') {
      soundEffects.success();
      triggerReaction('happy', 'ACCESS GRANTED! 🔑', 2500);
      const secretReply: ChatMessage = {
        id: `assistant-${++chatMsgCounter}-${Date.now()}`,
        sender: 'assistant',
        text: '🔑 ACCESS GRANTED! Opening Admin CMS for you, Sophia uwu~ *happy purrs*',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, secretReply]);
      if (onToggleAdmin) {
        onToggleAdmin();
      }
      return;
    }

    setIsChatLoading(true);
    triggerReaction('talking', 'Thinking... 💭', 3000);

    try {
      const replyText = await sendGeminiMessage(
        GEMINI_API_KEY,
        rawText,
        messages.slice(-4).map(m => ({ sender: m.sender, text: m.text }))
      );

      soundEffects.meow();
      triggerReaction('purring', 'Meow! 💚', 1800);

      const assistantMsg: ChatMessage = {
        id: `assistant-${++chatMsgCounter}-${Date.now()}`,
        sender: 'assistant',
        text: replyText || "*Purrs* Meow! Sophia is an IT student at Asia Pacific College ready to build great web apps!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `assistant-${++chatMsgCounter}-${Date.now()}`,
        sender: 'assistant',
        text: "*Purrs softly* Sophia Ysabel M. Juan is a 2nd-year IT student at Asia Pacific College! You can email her directly at sophiaysabeljuan@gmail.com.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        drag
        dragMomentum={false}
        initial={{ opacity: 0, scale: 0.9, x: 20, y: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        exit={{ opacity: 0, scale: 0.85 }}
        className="fixed z-50 select-none bottom-4 right-4 sm:right-8 sm:bottom-8"
        style={{ touchAction: 'none' }}
      >
        {/* Main Egg Keychain Shell - Styled after sketch "PIXEL TOMAGO" */}
        <div 
          className="relative transition-all duration-300 rounded-[50px] p-4 sm:p-5 shadow-2xl border-4"
          style={{
            width: isMinimized ? '220px' : activeMode === 'chat' ? '330px' : '290px',
            backgroundColor: 'var(--tamatam-shell)',
            borderColor: 'var(--tamatam-shell-border)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.4)'
          }}
        >
          {/* Keychain Loop Ring (Top-Right per user sketch) */}
          <div 
            className="absolute -top-5 right-7 w-7 h-7 rounded-full border-[5px] shadow-sm pointer-events-none"
            style={{ 
              borderColor: 'var(--tamatam-shell-border)',
              backgroundColor: 'transparent'
            }}
          />

          {/* Device Top Control Bar (Drag Handle & Window Controls) */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/10 dark:border-white/10 cursor-grab active:cursor-grabbing">
            <div className="flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5 opacity-60" />
              <span className="font-pixel text-xs tracking-wider font-bold uppercase opacity-80">
                PIXEL TOMAGO
              </span>
            </div>
            
            <div className="flex items-center gap-1">
              <button 
                type="button"
                onClick={onToggleAudio}
                title={audioEnabled ? "Mute retro sound" : "Enable retro sound"}
                className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              >
                {audioEnabled ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3 opacity-50" />}
              </button>
              <button 
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? "Expand device" : "Minimize device"}
                className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              >
                {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
              </button>
              <button 
                type="button"
                onClick={onClose}
                title="Close floating pet"
                className="p-1 rounded hover:bg-red-500/20 text-red-600 dark:text-red-400 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Mode Switch Tabs: [PET STATS] vs [TALK / AI CHAT] */}
          {!isMinimized && (
            <div className="flex items-center justify-center gap-1 mb-2 p-1 rounded-xl bg-black/10 dark:bg-white/10">
              <button
                type="button"
                onClick={() => setMode('pet')}
                className={`flex-1 py-1 rounded-lg font-pixel text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${
                  activeMode === 'pet'
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Cat className="w-3 h-3" />
                <span>PET STATS</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('chat')}
                className={`flex-1 py-1 rounded-lg font-pixel text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${
                  activeMode === 'chat'
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Bot className="w-3 h-3 text-emerald-400" />
                <span>AI CHAT</span>
              </button>
            </div>
          )}

          {/* LCD Screen Display Frame */}
          <div 
            className="relative rounded-2xl p-3 border-2 overflow-hidden shadow-inner transition-colors duration-300"
            style={{
              backgroundColor: 'var(--tamatam-lcd-bg)',
              borderColor: 'var(--tamatam-lcd-pixel)'
            }}
          >
            {/* Subtle CRT scanline overlay */}
            <div className="absolute inset-0 scanlines opacity-40 pointer-events-none" />

            {/* LCD Header Ticker */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-pixel tracking-wide border-b pb-1 mb-2 border-black/15">
              <span style={{ color: 'var(--tamatam-lcd-pixel)' }}>
                {activeMode === 'chat' ? 'TOMAGO-AI: READY' : `LVL ${stats.level} · ${stats.isSleeping ? 'SLEEPING' : stats.mood.toUpperCase()}`}
              </span>
              <span className="flex items-center gap-1 font-bold" style={{ color: 'var(--tamatam-lcd-pixel)' }}>
                {activeMode === 'chat' ? '★ ONLINE' : stats.happiness > 75 ? '★ READY' : stats.hunger < 30 ? '⚠ HUNGRY' : '♥ ACTIVE'}
              </span>
            </div>

            {/* Persistent Cat Mascot Canvas */}
            <div 
              onClick={handlePetCat}
              className={`relative z-10 flex flex-col items-center justify-center cursor-pointer group ${
                activeMode === 'chat' ? 'py-1' : 'py-2'
              }`}
              title="Click cat to pet & play reaction!"
            >
              {/* Floating Reaction Bubble */}
              <AnimatePresence>
                {reactionBubble && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.8 }}
                    animate={{ opacity: 1, y: -6, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute -top-3 z-20 px-2 py-0.5 rounded text-[11px] font-pixel bg-black/85 text-emerald-300 shadow-md border border-emerald-500/30 whitespace-nowrap"
                  >
                    {reactionBubble}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Pixel Cat Mascot SVG Sprite */}
              <motion.div
                animate={
                  reaction === 'purring' 
                    ? { y: [0, -6, 0, -4, 0], rotate: [0, -3, 3, 0] }
                    : reaction === 'eating'
                    ? { scale: [1, 1.08, 0.96, 1.05, 1], y: [0, -2, 0] }
                    : reaction === 'playing'
                    ? { y: [0, -10, 0, -8, 0], scale: [1, 1.1, 1] }
                    : reaction === 'talking'
                    ? { y: [0, -3, 0, -2, 0] }
                    : stats.isSleeping
                    ? { y: [0, 2, 0] }
                    : { y: [0, -2, 0] }
                }
                transition={{
                  repeat: stats.isSleeping || reaction === 'talking' ? Infinity : 0,
                  duration: stats.isSleeping ? 2.5 : 0.6,
                  ease: "easeInOut"
                }}
                className={`relative flex items-center justify-center drop-shadow-md transition-all ${
                  activeMode === 'chat' ? 'w-20 h-20' : 'w-28 h-28'
                }`}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <g>
                    {/* Tail */}
                    <motion.path
                      d="M 28 72 Q 16 68 18 54 Q 22 52 26 62"
                      fill="#4B5563"
                      animate={stats.isSleeping ? {} : { rotate: [-4, 6, -4], originX: "28px", originY: "72px" }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    />
                    
                    {/* Feet */}
                    <ellipse cx="40" cy="82" rx="7" ry="5" fill="#374151" />
                    <ellipse cx="60" cy="82" rx="7" ry="5" fill="#374151" />

                    {/* Torso */}
                    <ellipse cx="50" cy="68" rx="22" ry="18" fill="#6B7280" />
                    {/* Chest White Accent */}
                    <path d="M 44 60 Q 50 64 56 60 Q 54 75 46 75 Z" fill="#E5E7EB" />

                    {/* Head */}
                    <ellipse cx="50" cy="42" rx="25" ry="20" fill="#6B7280" />

                    {/* Ears */}
                    <polygon points="28,34 36,16 45,28" fill="#4B5563" />
                    <polygon points="31,31 36,20 42,27" fill="#F472B6" opacity="0.6" />
                    <polygon points="72,34 64,16 55,28" fill="#4B5563" />
                    <polygon points="69,31 64,20 58,27" fill="#F472B6" opacity="0.6" />

                    {/* Stripes */}
                    <line x1="50" y1="26" x2="50" y2="34" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="43" y1="28" x2="45" y2="34" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
                    <line x1="57" y1="28" x2="55" y2="34" stroke="#374151" strokeWidth="2" strokeLinecap="round" />

                    {/* Muzzle */}
                    <ellipse cx="50" cy="50" rx="9" ry="6" fill="#F3F4F6" />
                    <polygon points="48,47 52,47 50,50" fill="#F472B6" />
                    <path d="M 47 52 Q 50 54 53 52" stroke="#374151" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                    {/* Whiskers */}
                    <line x1="32" y1="48" x2="22" y2="47" stroke="#D1D5DB" strokeWidth="1.5" />
                    <line x1="32" y1="51" x2="20" y2="53" stroke="#D1D5DB" strokeWidth="1.5" />
                    <line x1="68" y1="48" x2="78" y2="47" stroke="#D1D5DB" strokeWidth="1.5" />
                    <line x1="68" y1="51" x2="80" y2="53" stroke="#D1D5DB" strokeWidth="1.5" />

                    {/* Striking White-Green Cat Eyes */}
                    {stats.isSleeping ? (
                      <g stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round">
                        <path d="M 36 42 Q 40 45 44 42" />
                        <path d="M 56 42 Q 60 45 64 42" />
                      </g>
                    ) : blink ? (
                      <g stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="35" y1="41" x2="44" y2="41" />
                        <line x1="56" y1="41" x2="65" y2="41" />
                      </g>
                    ) : reaction === 'purring' ? (
                      <g stroke="#22C55E" strokeWidth="3" fill="none" strokeLinecap="round">
                        <path d="M 35 43 Q 40 37 45 43" />
                        <path d="M 55 43 Q 60 37 65 43" />
                      </g>
                    ) : (
                      <g>
                        <ellipse cx="39" cy="40" rx="5.5" ry="6.5" fill="#22C55E" />
                        <ellipse cx="61" cy="40" rx="5.5" ry="6.5" fill="#22C55E" />
                        <ellipse cx="39" cy="40" rx="4.8" ry="5.8" fill="#4ADE80" />
                        <ellipse cx="61" cy="40" rx="4.8" ry="5.8" fill="#4ADE80" />
                        <ellipse cx="39" cy="40" rx="1.8" ry="5.2" fill="#064E3B" />
                        <ellipse cx="61" cy="40" rx="1.8" ry="5.2" fill="#064E3B" />
                        <circle cx="37.5" cy="37.5" r="1.6" fill="#FFFFFF" />
                        <circle cx="40.5" cy="42.5" r="0.9" fill="#DCFCE7" />
                        <circle cx="59.5" cy="37.5" r="1.6" fill="#FFFFFF" />
                        <circle cx="62.5" cy="42.5" r="0.9" fill="#DCFCE7" />
                      </g>
                    )}
                  </g>
                </svg>

                {stats.isSleeping && (
                  <motion.div
                    animate={{ y: [-2, -18], opacity: [0, 1, 0], x: [0, 6] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                    className="absolute -top-1 right-2 text-sm font-pixel font-bold text-emerald-300"
                  >
                    Zzz
                  </motion.div>
                )}

                {reaction === 'purring' && (
                  <motion.div
                    animate={{ y: [-5, -20], opacity: [0, 1, 0], scale: [0.8, 1.2, 0.9] }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute -top-3 left-4 text-emerald-400"
                  >
                    <Heart className="w-4 h-4 fill-emerald-400" />
                  </motion.div>
                )}
              </motion.div>

              <span className="text-[10px] font-pixel tracking-wider text-black/60 dark:text-emerald-200/80 mt-0.5 group-hover:underline">
                [CLICK CAT TO PET]
              </span>
            </div>

            {/* MODE 1: PET CARE STATS METERS */}
            {activeMode === 'pet' && !isMinimized && (
              <div className="relative z-10 pt-2 border-t border-black/15 space-y-1.5 text-[11px] font-pixel">
                <div>
                  <div className="flex justify-between items-center text-black/80 dark:text-emerald-300 mb-0.5">
                    <span className="flex items-center gap-1 font-bold">
                      <Heart className="w-3 h-3 text-red-500 fill-red-500" /> HAPPINESS
                    </span>
                    <span className="tabular-nums font-mono">{Math.round(stats.happiness)}%</span>
                  </div>
                  <div className="w-full h-2 rounded bg-black/20 overflow-hidden">
                    <div 
                      className="h-full transition-all duration-300 bg-red-500"
                      style={{ width: `${Math.max(0, Math.min(100, stats.happiness))}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-black/80 dark:text-emerald-300 mb-0.5">
                    <span className="flex items-center gap-1 font-bold">
                      <Utensils className="w-3 h-3 text-amber-500" /> HUNGER (FULL)
                    </span>
                    <span className="tabular-nums font-mono">{Math.round(stats.hunger)}%</span>
                  </div>
                  <div className="w-full h-2 rounded bg-black/20 overflow-hidden">
                    <div 
                      className="h-full transition-all duration-300 bg-amber-500"
                      style={{ width: `${Math.max(0, Math.min(100, stats.hunger))}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-black/80 dark:text-emerald-300 mb-0.5">
                    <span className="flex items-center gap-1 font-bold">
                      <Sparkles className="w-3 h-3 text-emerald-500" /> ENERGY
                    </span>
                    <span className="tabular-nums font-mono">{Math.round(stats.energy)}%</span>
                  </div>
                  <div className="w-full h-2 rounded bg-black/20 overflow-hidden">
                    <div 
                      className="h-full transition-all duration-300 bg-emerald-500"
                      style={{ width: `${Math.max(0, Math.min(100, stats.energy))}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* MODE 2: INTEGRATED AI CHAT STREAM */}
            {activeMode === 'chat' && !isMinimized && (
              <div className="relative z-10 pt-2 border-t border-black/15 flex flex-col space-y-2">
                {/* Chat Log Window inside LCD */}
                <div className="h-36 overflow-y-auto space-y-2 p-1.5 rounded-lg bg-black/15 font-mono text-[11px] leading-tight">
                  {messages.map((m) => (
                    <div 
                      key={m.id}
                      className={`p-1.5 rounded ${
                        m.sender === 'user' 
                          ? 'bg-black/30 text-white ml-2 text-right' 
                          : 'bg-emerald-950/40 text-emerald-300 mr-2 border border-emerald-500/20'
                      }`}
                    >
                      <span className="font-bold opacity-70 block text-[9px]">
                        {m.sender === 'user' ? 'YOU:' : 'TOMAGO-AI:'}
                      </span>
                      <span>{m.text}</span>
                    </div>
                  ))}

                  {isChatLoading && (
                    <div className="p-1.5 rounded bg-emerald-950/40 text-emerald-300 font-pixel text-xs animate-pulse">
                      Tomago is thinking with Gemini...
                    </div>
                  )}
                  <div ref={chatScrollRef} />
                </div>

                {/* Quick Prompts strip */}
                <div className="flex gap-1 overflow-x-auto pb-1 text-[10px] font-pixel">
                  {quickPrompts.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handleSendChatMessage(p)}
                      className="px-1.5 py-0.5 rounded bg-black/25 text-emerald-300 hover:bg-black/45 shrink-0 whitespace-nowrap border border-black/20"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* Integrated Chat Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendChatMessage();
                  }}
                  className="flex items-center gap-1"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask Tomago about Sophia..."
                    className="flex-1 px-2 py-1 rounded-lg bg-black/30 border border-black/30 text-black dark:text-emerald-200 placeholder:text-black/50 dark:placeholder:text-emerald-400/50 text-[11px] font-mono focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isChatLoading || !chatInput.trim()}
                    className="p-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Action Buttons for PET CARE */}
          {activeMode === 'pet' && !isMinimized && (
            <div className="pt-3">
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handleFeed}
                  className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-neutral-900 text-white dark:bg-neutral-800 dark:text-neutral-100 hover:scale-[1.03] active:scale-[0.96] shadow transition-all border border-neutral-700"
                  title="Feed cat (+Hunger, +Happiness)"
                >
                  <Utensils className="w-3.5 h-3.5 mb-1 text-amber-400" />
                  <span className="font-pixel text-[11px] font-bold">FEED</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlay}
                  className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-neutral-900 text-white dark:bg-neutral-800 dark:text-neutral-100 hover:scale-[1.03] active:scale-[0.96] shadow transition-all border border-neutral-700"
                  title="Play mini-game (+Happiness, -Energy)"
                >
                  <Sparkles className="w-3.5 h-3.5 mb-1 text-cyan-400" />
                  <span className="font-pixel text-[11px] font-bold">PLAY</span>
                </button>

                <button
                  type="button"
                  onClick={handleSleepToggle}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all border ${
                    stats.isSleeping 
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-inner' 
                      : 'bg-neutral-900 text-white dark:bg-neutral-800 dark:text-neutral-100 hover:scale-[1.03] active:scale-[0.96] border-neutral-700'
                  }`}
                  title={stats.isSleeping ? "Wake up cat" : "Nap time (+Energy)"}
                >
                  {stats.isSleeping ? (
                    <Sun className="w-3.5 h-3.5 mb-1 text-amber-300" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 mb-1 text-indigo-300" />
                  )}
                  <span className="font-pixel text-[11px] font-bold">
                    {stats.isSleeping ? 'WAKE' : 'SLEEP'}
                  </span>
                </button>
              </div>

              {/* Lower 3 Hardware Buttons (A, B, C) matching user sketch */}
              <div className="flex items-center justify-center gap-6 pt-3 mt-1">
                <button
                  type="button"
                  onClick={handleFeed}
                  className="w-5 h-5 rounded-full bg-neutral-800 border-2 border-neutral-600 shadow-md active:translate-y-0.5 hover:bg-neutral-700 flex items-center justify-center text-[9px] font-pixel text-white"
                  title="Button A: Feed"
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={handlePlay}
                  className="w-5 h-5 rounded-full bg-neutral-800 border-2 border-neutral-600 shadow-md active:translate-y-0.5 hover:bg-neutral-700 flex items-center justify-center text-[9px] font-pixel text-white"
                  title="Button B: Play"
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => setMode('chat')}
                  className="w-5 h-5 rounded-full bg-emerald-700 border-2 border-emerald-500 shadow-md active:translate-y-0.5 hover:bg-emerald-600 flex items-center justify-center text-[9px] font-pixel text-white"
                  title="Button C: Switch to AI Chat"
                >
                  C
                </button>
              </div>

              <div className="flex justify-between items-center pt-2 text-[10px] font-pixel opacity-70">
                <span>DRAG ANYWHERE TO MOVE</span>
                <button
                  type="button"
                  onClick={handleResetStats}
                  className="hover:underline flex items-center gap-0.5"
                >
                  <RotateCcw className="w-2.5 h-2.5" /> RESET
                </button>
              </div>
            </div>
          )}

          {/* Quick toggle back to Pet mode from Chat */}
          {activeMode === 'chat' && !isMinimized && (
            <div className="pt-2 flex justify-between items-center text-[10px] font-pixel opacity-70">
              <button
                type="button"
                onClick={() => setMode('pet')}
                className="hover:underline flex items-center gap-1 font-bold text-primary"
              >
                ← BACK TO PET CARE
              </button>
              <span>DRAG WIDGET ANYWHERE</span>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
