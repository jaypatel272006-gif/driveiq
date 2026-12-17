import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  Search,
  Bot,
  Sun,
  Moon,
  Bookmark,
  GitCompare,
  ShieldCheck,
  Zap,
  Calculator,
  Car,
  User,
  Sliders,
  DollarSign,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    shortlistIds,
    compareIds,
    setIsSearchOpen,
    setIsAIAdvisorOpen
  } = useApp();
  const location = useLocation();
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsToolsOpen(false);
    setIsMobileDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setIsToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const primaryLinks = [
    { path: '/', label: 'Home', icon: Compass },
    { path: '/find-my-car', label: 'Find My Car', icon: Sliders, highlight: true },
    { path: '/cars', label: 'Cars', icon: Car },
    { path: '/compare', label: 'Compare', icon: GitCompare, badge: compareIds.length },
    { path: '/variants', label: 'Variants', icon: Layers },
    { path: '/ev', label: 'EV Hub', icon: Zap }
  ];

  const toolLinks = [
    { path: '/finance', label: 'Finance & EMI Studio', icon: DollarSign, desc: 'Loan EMI & affordability' },
    { path: '/ownership', label: 'Ownership Cost (TCO)', icon: Calculator, desc: '3/5/7-year running costs' },
    { path: '/safety', label: 'Safety Intelligence', icon: ShieldCheck, desc: 'NCAP & ADAS ratings' },
    { path: '/resale', label: 'Resale Value Predictor', icon: TrendingUp, desc: '7-year retention curve' },
    { path: '/used', label: 'New vs Used Verdict', icon: Car, desc: 'Financial trade-off engine' }
  ];

  const isToolsActive = toolLinks.some(t => t.path === location.pathname);

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#05070D]/85 border-b border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="DriveIQ Home">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#05070D] rounded-[11px] flex items-center justify-center">
                <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
              </div>
            </div>
            <div>
              <span className="text-lg font-black tracking-wider text-white font-mono">
                DRIVE<span className="text-cyan-400">IQ</span>
              </span>
              <span className="hidden sm:block text-[8px] font-semibold text-slate-400 tracking-widest uppercase">
                Automotive Intelligence OS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {primaryLinks.map(link => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                    isActive
                      ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                      : link.highlight
                      ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold font-tech-mono bg-cyan-500 text-slate-950">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Tools & Calculators Dropdown */}
            <div className="relative" ref={toolsRef}>
              <button
                type="button"
                onClick={() => setIsToolsOpen(prev => !prev)}
                aria-expanded={isToolsOpen}
                aria-haspopup="menu"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all whitespace-nowrap ${
                  isToolsActive
                    ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Calculators</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isToolsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    role="menu"
                    className="absolute right-0 mt-2 w-64 glass-panel p-2 rounded-2xl border border-cyan-500/25 shadow-2xl space-y-1 z-50"
                  >
                    {toolLinks.map(tool => {
                      const Icon = tool.icon;
                      const active = location.pathname === tool.path;
                      return (
                        <Link
                          key={tool.path}
                          to={tool.path}
                          role="menuitem"
                          className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                            active
                              ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                              : 'hover:bg-white/5 text-slate-200'
                          }`}
                        >
                          <div className="p-1.5 rounded-lg bg-slate-900 border border-white/10 text-cyan-400 shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold block">{tool.label}</span>
                            <span className="text-[10px] text-slate-400 block">{tool.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/garage"
              className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                location.pathname === '/garage'
                  ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Garage</span>
              {shortlistIds.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold font-tech-mono bg-amber-400 text-slate-950">
                  {shortlistIds.length}
                </span>
              )}
            </Link>
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open Global Search"
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 bg-[#080C14] border border-white/10 hover:border-white/20 hover:text-slate-200 transition-all"
              title="Global Search (Cmd + K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden xl:inline">Search cars, tools...</span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-tech-mono bg-slate-900 text-slate-400 rounded border border-white/10">
                ⌘K
              </kbd>
            </button>

            {/* AI Advisor Trigger */}
            <button
              onClick={() => setIsAIAdvisorOpen(true)}
              aria-label="Open DriveIQ AI Advisor"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-cyan-300 bg-cyan-950/60 border border-cyan-500/40 hover:bg-cyan-900/50 shadow-md shadow-cyan-950/40 transition-all"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">AI Advisor</span>
            </button>

            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-[#080C14] border border-white/10 hover:border-white/20 transition-all"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
            </button>

            {/* User / Garage Link (Desktop) */}
            <Link
              to="/garage"
              aria-label="My Garage Dashboard"
              className="hidden sm:flex p-2 rounded-lg text-slate-300 hover:text-white bg-[#080C14] border border-white/10 hover:border-white/20 transition-all"
              title="My Garage Dashboard"
            >
              <User className="w-4 h-4" />
            </Link>

            {/* Mobile/Tablet Menu Drawer Toggle */}
            <button
              onClick={() => setIsMobileDrawerOpen(prev => !prev)}
              aria-label="Open Navigation Menu"
              aria-expanded={isMobileDrawerOpen}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-[#080C14] border border-white/10 hover:border-cyan-500/40 transition-all"
            >
              {isMobileDrawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Down Full Navigation Drawer */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-16 z-30 bg-[#05070D]/95 backdrop-blur-2xl border-b border-white/10 overflow-y-auto p-4 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 px-2">
                Core Platform
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[...primaryLinks, { path: '/garage', label: 'My Garage', icon: Bookmark, badge: shortlistIds.length }].map(link => {
                  const Icon = link.icon;
                  const active = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs font-bold ${
                        active
                          ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                          : 'bg-slate-900/70 border-white/10 text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-cyan-400" />
                        {link.label}
                      </span>
                      {link.badge !== undefined && link.badge > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500 text-slate-950">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 px-2">
                Calculators & Intelligence
              </span>
              <div className="space-y-2">
                {toolLinks.map(tool => {
                  const Icon = tool.icon;
                  const active = location.pathname === tool.path;
                  return (
                    <Link
                      key={tool.path}
                      to={tool.path}
                      className={`p-3 rounded-xl border flex items-center gap-3 ${
                        active
                          ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                          : 'bg-slate-900/70 border-white/10 text-slate-200'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-slate-950 border border-white/10 text-cyan-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold block">{tool.label}</span>
                        <span className="text-[10px] text-slate-400 block">{tool.desc}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
