import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, Database, Navigation, Sparkles, Zap } from 'lucide-react';

interface InitialLoaderProps {
  onComplete?: () => void;
}

const STATUS_MESSAGES = [
  { text: 'INITIALIZING DRIVEIQ', icon: Cpu },
  { text: 'LOADING VEHICLE TELEMETRY', icon: Database },
  { text: 'CALIBRATING MATCH ENGINE', icon: Sparkles },
  { text: 'PREPARING DISCOVERY SUITE', icon: Navigation },
  { text: 'SYSTEM READY', icon: ShieldCheck }
];

const SESSION_BOOT_KEY = 'driveiq_session_booted';

export const InitialLoader: React.FC<InitialLoaderProps> = ({ onComplete }) => {
  const alreadyBooted =
    typeof window !== 'undefined' &&
    (() => {
      try {
        return sessionStorage.getItem(SESSION_BOOT_KEY) === '1';
      } catch {
        return true;
      }
    })();

  const [isVisible, setIsVisible] = useState(!alreadyBooted);
  const [progress, setProgress] = useState(alreadyBooted ? 100 : 0);
  const [statusIndex, setStatusIndex] = useState(0);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_BOOT_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setIsVisible(false);
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (alreadyBooted) return;

    const interval = window.setInterval(() => {
      setProgress(prev => Math.min(100, prev + 20));
    }, 80);

    // Hard safety timeout so loader can NEVER trap clicks on slow mobile CPUs
    const hardTimeout = window.setTimeout(() => {
      window.clearInterval(interval);
      dismiss();
    }, 900);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(hardTimeout);
    };
  }, [alreadyBooted, dismiss]);

  useEffect(() => {
    if (!isVisible) return;
    if (progress > 85) setStatusIndex(4);
    else if (progress > 62) setStatusIndex(3);
    else if (progress > 38) setStatusIndex(2);
    else if (progress > 16) setStatusIndex(1);

    if (progress >= 100) {
      const doneTimer = window.setTimeout(dismiss, 120);
      return () => window.clearTimeout(doneTimer);
    }
  }, [progress, isVisible, dismiss]);

  const CurrentIcon = STATUS_MESSAGES[statusIndex].icon;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={dismiss}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#080D18] text-slate-100 overflow-hidden select-none px-4 cursor-pointer"
          role="status"
          aria-label="Loading DriveIQ Platform"
        >
          {/* Skip Button for Instant Access */}
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              dismiss();
            }}
            className="absolute top-6 right-6 min-h-[44px] px-4 rounded-xl text-sm font-semibold text-slate-200 bg-white/5 border border-white/15 hover:border-cyan-400/50 transition-colors cursor-pointer"
          >
            Skip →
          </button>

          <div className="flex flex-col items-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-[#2563EB] flex items-center justify-center shadow-lg">
              <Zap className="w-8 h-8 text-white" />
            </div>

            <div className="text-center space-y-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                DRIVE<span className="text-[#22D3EE]">IQ</span>
              </h1>
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
                Automotive Intelligence
              </p>
            </div>

            <div className="w-64 sm:w-72 space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-cyan-400 font-medium">
                  <CurrentIcon className="w-3.5 h-3.5" />
                  {STATUS_MESSAGES[statusIndex].text}
                </span>
                <span className="font-semibold text-white">{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#0D1422] rounded-full border border-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[#22D3EE] rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
