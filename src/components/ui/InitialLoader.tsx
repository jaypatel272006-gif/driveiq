import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, Database, Navigation, Sparkles, Zap } from 'lucide-react';

interface InitialLoaderProps {
  onComplete?: () => void;
}

const STATUS_MESSAGES = [
  { text: 'INITIALIZING DRIVEIQ OS', icon: Cpu },
  { text: 'LOADING VEHICLE TELEMETRY', icon: Database },
  { text: 'CALIBRATING MATCH ENGINE', icon: Sparkles },
  { text: 'PREPARING DISCOVERY SUITE', icon: Navigation },
  { text: 'SYSTEM READY', icon: ShieldCheck }
];

const SESSION_BOOT_KEY = 'driveiq_session_booted';

export const InitialLoader: React.FC<InitialLoaderProps> = ({ onComplete }) => {
  const alreadyBooted = typeof window !== 'undefined' && sessionStorage.getItem(SESSION_BOOT_KEY) === '1';
  const [isVisible, setIsVisible] = useState(!alreadyBooted);
  const [progress, setProgress] = useState(alreadyBooted ? 100 : 0);
  const [statusIndex, setStatusIndex] = useState(0);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_BOOT_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setIsVisible(false);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    if (alreadyBooted) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(dismiss, 240);
          return 100;
        }

        const next = Math.min(100, prev + 9);
        if (next > 85) setStatusIndex(4);
        else if (next > 62) setStatusIndex(3);
        else if (next > 38) setStatusIndex(2);
        else if (next > 16) setStatusIndex(1);

        return next;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [alreadyBooted]);

  const CurrentIcon = STATUS_MESSAGES[statusIndex].icon;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#05070D] text-slate-100 overflow-hidden select-none px-4"
          role="status"
          aria-label="Loading DriveIQ Platform"
        >
          {/* Ambient Cyan-Blue Lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.14)_0%,rgba(59,130,246,0.06)_42%,transparent_72%)] pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, #06b6d4 1px, transparent 1px), linear-gradient(to bottom, #06b6d4 1px, transparent 1px)`,
              backgroundSize: '44px 44px'
            }}
          />

          {/* Skip Button for Instant Access */}
          <button
            onClick={dismiss}
            className="absolute top-6 right-6 px-3 py-1.5 rounded-lg text-[11px] font-mono text-slate-400 hover:text-cyan-300 bg-white/5 border border-white/10 hover:border-cyan-500/40 transition-colors"
          >
            Skip →
          </button>

          {/* Animated Automotive Tachometer / Orbit Lockup */}
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-cyan-500/25 border-t-cyan-400 border-r-transparent"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 rounded-full border border-blue-500/20 border-b-blue-400/70 border-l-transparent"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0_305deg,rgba(6,182,212,0.18)_360deg)] pointer-events-none"
            />

            {/* Center Emblem */}
            <div className="relative z-10 flex flex-col items-center justify-center w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-[#070B14]/90 backdrop-blur-xl border border-cyan-500/35 shadow-[0_0_50px_rgba(6,182,212,0.22)]">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center mb-2">
                <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400/30" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-400 font-mono">
                DRIVE<span className="text-cyan-400">IQ</span>
              </h1>
              <p className="mt-1 text-[9px] font-bold tracking-[0.28em] text-cyan-400/80 uppercase">
                Automotive Intelligence
              </p>
            </div>
          </div>

          {/* Telemetry Status & Progress */}
          <div className="w-full max-w-sm flex flex-col items-center">
            <div className="flex items-center gap-2 h-6 mb-3 text-cyan-300 text-xs font-mono tracking-wider">
              <CurrentIcon className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>{STATUS_MESSAGES[statusIndex].text}</span>
            </div>

            <div className="w-full">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1.5 tracking-wider">
                <span>OS TELEMETRY BOOT</span>
                <span className="text-cyan-400 font-bold">{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full p-0.5 border border-cyan-500/25 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-cyan-300 rounded-full shadow-[0_0_12px_#06b6d4]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.08, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
