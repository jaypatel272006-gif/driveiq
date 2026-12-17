import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { generateAIAdvisorResponse, ChatMessage } from '../../services/aiAdvisorService';
import { CARS_DATA } from '../../data/cars';
import { VehicleImage } from '../ui/VehicleImage';
import { Bot, X, Send, Sparkles, ArrowRight, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CHAT_STORAGE_KEY = 'driveiq_ai_chat_history_v1';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'msg-init',
  sender: 'ai',
  text: 'Hello! I am your **DriveIQ Autonomous AI Advisor**. I analyze vehicle specs, fuel economics, safety ratings, and resale data to give you factual car buying guidance.\n\nHow can I help you today?',
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

function renderFormattedText(text: string): React.ReactNode {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1rem]">
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="font-bold text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <em key={partIdx} className="italic text-cyan-300">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <React.Fragment key={partIdx}>{part}</React.Fragment>;
        })}
      </span>
    );
  });
}

export const AIAdvisorDrawer: React.FC = () => {
  const { isAIAdvisorOpen, setIsAIAdvisorOpen, userProfile, aiQueuedPrompt, clearAIQueuedPrompt } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [INITIAL_MESSAGE];
    } catch {
      return [INITIAL_MESSAGE];
    }
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // ignore quota errors
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      try {
        const { responseText, suggestedCarIds } = generateAIAdvisorResponse(query, userProfile);
        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedCars: suggestedCarIds
        };
        setMessages(prev => [...prev, aiMsg]);
      } catch {
        setMessages(prev => [
          ...prev,
          {
            id: `ai-err-${Date.now()}`,
            sender: 'ai',
            text: 'I encountered an issue analyzing that request. Try asking about a specific model (like Creta, Seltos, Nexon EV) or your budget.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } finally {
        setIsTyping(false);
      }
    }, 450);
  };

  useEffect(() => {
    if (isAIAdvisorOpen && aiQueuedPrompt) {
      const prompt = aiQueuedPrompt;
      clearAIQueuedPrompt();
      handleSend(prompt);
    }
  }, [isAIAdvisorOpen, aiQueuedPrompt]);

  const handleClearChat = () => {
    const fresh = {
      ...INITIAL_MESSAGE,
      id: `msg-init-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([fresh]);
    localStorage.removeItem(CHAT_STORAGE_KEY);
  };

  if (!isAIAdvisorOpen) return null;

  const samplePrompts = [
    'Best automatic SUV under ₹15 Lakhs?',
    'Creta vs Seltos comparison',
    'Is EV worth it for 1,500 km/month?',
    'Which variant has ADAS and sunroof?'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          role="dialog"
          aria-label="DriveIQ AI Advisor"
          className="w-full max-w-lg bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <Bot className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                  DriveIQ AI Advisor
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    ONLINE
                  </span>
                </h2>
                <p className="text-[11px] text-slate-400">Context-Aware Automotive Engine</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleClearChat}
                aria-label="Clear chat history"
                title="Clear Chat History"
                className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsAIAdvisorOpen(false)}
                aria-label="Close AI Advisor"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 ${
                    msg.sender === 'user'
                      ? 'bg-cyan-600 text-white rounded-br-none shadow-lg shadow-cyan-900/30'
                      : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-bl-none shadow-md'
                  }`}
                >
                  {msg.sender === 'ai' ? renderFormattedText(msg.text) : msg.text}
                </div>

                {/* Suggested Car Cards */}
                {msg.suggestedCars && msg.suggestedCars.length > 0 && (
                  <div className="mt-3 w-full space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      Suggested Vehicles:
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {msg.suggestedCars.map(carId => {
                        const car = CARS_DATA.find(c => c.id === carId);
                        if (!car) return null;

                        return (
                          <button
                            key={car.id}
                            type="button"
                            onClick={() => {
                              setIsAIAdvisorOpen(false);
                              navigate(car.canonicalRoute || `/cars/${car.id}`);
                            }}
                            className="w-full text-left flex items-center justify-between p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-9 rounded overflow-hidden shrink-0 border border-slate-800">
                                <VehicleImage src={car.images.hero || car.image} alt={car.name} />
                              </div>
                              <div>
                                <h3 className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                                  {car.name}
                                </h3>
                                <p className="text-[10px] text-slate-400">
                                  ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L • {car.ncapRating}-Star Safety
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {/* Animated Typing Indicator */}
            {isTyping && (
              <div className="flex items-start">
                <div className="px-4 py-3 rounded-2xl rounded-bl-none bg-slate-800/90 border border-slate-700/60 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Ticker */}
          <div className="p-2 bg-slate-950/40 border-t border-slate-800 flex gap-1.5 overflow-x-auto no-scrollbar">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-800 text-cyan-300 hover:bg-slate-700 whitespace-nowrap transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center gap-2">
            <input
              type="text"
              aria-label="Ask AI Advisor"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI Advisor about cars, specs, fuel costs..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={() => handleSend()}
              aria-label="Send message"
              disabled={isTyping || !input.trim()}
              className="p-2 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 disabled:opacity-40 font-bold transition-all shadow-lg shadow-cyan-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
