import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Bot, 
  Send, 
  Cat, 
  Sparkles, 
  RotateCcw, 
  User, 
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import { ChatMessage } from '../types';
import { soundEffects } from '../utils/audio';
import { sendGeminiMessage } from '../utils/ai';

const GEMINI_API_KEY =
  (import.meta as any).env?.VITE_GEMINI_API_KEY ||
  (import.meta as any).env?.GEMINI_API_KEY ||
  (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '') ||
  '';

export const AIChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: "Meow! *purrs* I'm Tomago-AI, Sophia Ysabel M. Juan's virtual companion! Ask me anything about Sophia's studies at Asia Pacific College, her projects, tech stack, or how to contact her at sophiaysabeljuan@gmail.com!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "What is Sophia's tech stack?",
    "Tell me about her Asia Pacific College studies",
    "What are her featured projects?",
    "How does the Pixel Tomago pet work?",
    "How do I hire or email Sophia?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    soundEffects.click();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const replyText = await sendGeminiMessage(
        GEMINI_API_KEY,
        text,
        messages.slice(-5).map(m => ({ sender: m.sender, text: m.text }))
      );

      soundEffects.meow();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: replyText || "*Purrs* Meow! Sophia is an IT student at Asia Pacific College ready to build great web apps!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: "*Purrs softly* Sophia Ysabel M. Juan is a 2nd-year IT student at Asia Pacific College specializing in interactive web development! Feel free to reach her directly at sophiaysabeljuan@gmail.com.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    soundEffects.click();
    setMessages([
      {
        id: 'msg-welcome',
        sender: 'assistant',
        text: "Meow! *purrs* Chat refreshed! Ask me anything about Sophia Ysabel M. Juan and Asia Pacific College!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-1 font-mono">
          <span>ASSISTANT</span>
          <span aria-hidden="true">·</span>
          <span>GEMINI 3.8 FLASH</span>
          <span aria-hidden="true">·</span>
          <span>PORTFOLIO INTELLIGENCE</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary flex items-center gap-2.5">
          <span>Tomago-AI Portfolio Companion</span>
          <span className="text-[11px] font-pixel px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/30">
            ONLINE
          </span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Ask real-time questions about Sophia's background at Asia Pacific College, her technical competencies, projects, and contact details.
        </p>
      </div>

      {/* Main Chat Box Container */}
      <div className="rounded-2xl border border-subtle bg-surface flex flex-col h-[520px] shadow-sm overflow-hidden">
        {/* Chat Window Top Bar */}
        <div className="px-4 py-3 border-b border-subtle flex items-center justify-between bg-surface-elevated text-xs font-mono">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-neutral-900 text-emerald-400 flex items-center justify-center font-pixel text-xs">
              <Cat className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-primary">tomago_ai_agent</span>
            <span className="text-muted">· gemini-3.8-flash</span>
          </div>

          <button
            type="button"
            onClick={handleResetChat}
            className="flex items-center gap-1 text-muted hover:text-primary transition-colors text-xs"
            title="Reset conversation"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-lg bg-neutral-900 text-emerald-400 flex items-center justify-center shrink-0 font-pixel text-xs shadow-sm">
                    <Cat className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 rounded-br-xs'
                      : 'bg-surface-elevated border border-subtle text-primary rounded-bl-xs'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <div className={`text-[10px] font-mono mt-1 ${isUser ? 'text-white/60 dark:text-neutral-500 text-right' : 'text-muted'}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {isUser && (
                  <div className="w-7 h-7 rounded-lg bg-black/10 dark:bg-white/10 text-primary flex items-center justify-center shrink-0 text-xs">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-7 h-7 rounded-lg bg-neutral-900 text-emerald-400 flex items-center justify-center shrink-0">
                <Cat className="w-4 h-4 animate-pulse" />
              </div>
              <div className="p-3 rounded-2xl bg-surface-elevated border border-subtle text-xs text-muted font-pixel flex items-center gap-1.5">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce [animation-delay:0.2s]">●</span>
                <span className="animate-bounce [animation-delay:0.4s]">●</span>
                <span className="ml-1">Thinking with Gemini...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Prompts */}
        <div className="px-4 py-2 border-t border-subtle/50 bg-canvas overflow-x-auto flex items-center gap-2">
          <span className="text-[10px] font-pixel text-muted shrink-0 uppercase">
            QUICK PROMPTS:
          </span>
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 rounded-lg border border-subtle bg-surface text-[11px] text-muted hover:text-primary hover:border-strong transition-colors whitespace-nowrap"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 border-t border-subtle bg-surface flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Sophia's APC IT journey, projects, skills..."
            className="flex-1 px-3.5 py-2 rounded-xl border border-subtle bg-canvas text-xs sm:text-sm text-primary focus:outline-none focus:border-strong transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 disabled:opacity-40 transition-opacity"
            title="Send Message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
