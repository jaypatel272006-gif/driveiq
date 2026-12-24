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
  Layers,
  Sparkles,
  Building2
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

  const discoverLinks = [
    { path: '/launches', label: 'Recently Launched', icon: Sparkles, desc: 'New launches, EVs & facelifts' },
    { path: '/manufacturers', label: 'Manufacturers', icon: Building2, desc: 'Browse all 23+ Indian brands' }
  ];

  const toolLinks = [
    { path: '/finance', label: 'Finance & EMI Studio', icon: DollarSign, desc: 'Loan EMI & affordability' },
    { path: '/ownership', label: 'Ownership Cost (TCO)', icon: Calculator, desc: '3/5/7-year running costs' },
    { path: '/safety', label: 'Safety Intelligence', icon: ShieldCheck, desc: 'NCAP & ADAS ratings' },
    { path: '/resale', label: 'Resale Value Predictor', icon: TrendingUp, desc: '7-year retention curve' },
    { path: '/used', label: 'New vs Used Verdict', icon: Car, desc: 'Financial trade-off engine' }
  ];

  const isToolsActive = [...discoverLinks, ...toolLinks].some(
    t => t.path === location.pathname || (t.path === '/manufacturers' && location.pathname.startsWith('/manufacturers/'))
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#080D18]/90 border-b border-[var(--border-subtle)] transition-colors">
        <div className="driveiq-container h-[72px] flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="DriveIQ Home">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white block leading-none">
                DRIVE<span className="text-cyan-400">IQ</span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-400 tracking-wide mt-0.5">
                Automotive Intelligence
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 shrink-0" aria-label="Main Navigation">
            {primaryLinks.map(link => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative min-h-[40px] px-2.5 py-2 rounded-[10px] text-[13px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                      : link.highlight
                      ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/15'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 hidden 2xl:block shrink-0" />
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-[#2563EB] text-white inline-flex items-center justify-center tabular-nums">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Explore & Calculators Dropdown */}
            <div className="relative shrink-0" ref={toolsRef}>
              <button
                type="button"
                onClick={() => setIsToolsOpen(prev => !prev)}
                aria-expanded={isToolsOpen}
                aria-haspopup="menu"
                className={`min-h-[40px] px-2.5 py-2 rounded-[10px] text-[13px] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                  isToolsActive
                    ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Calculator className="w-3.5 h-3.5 hidden 2xl:block shrink-0" />
                <span>Explore</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isToolsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.14 }}
                    role="menu"
                    className="absolute right-0 mt-2 w-72 card-level-3 p-2 space-y-1 z-50"
                  >
                    <div className="px-3 pt-1.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Discover Database
                    </div>
                    {discoverLinks.map(item => {
                      const Icon = item.icon;
                      const active =
                        location.pathname === item.path ||
                        (item.path === '/manufacturers' && location.pathname.startsWith('/manufacturers/'));
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          role="menuitem"
                          className={`flex items-start gap-3 p-3 rounded-xl transition-colors min-h-[44px] ${
                            active
                              ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                              : 'hover:bg-white/5 text-slate-200 border border-transparent'
                          }`}
                        >
                          <div className="p-2 rounded-lg card-level-1 text-emerald-400 shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-semibold block">{item.label}</span>
                            <span className="text-[12px] text-slate-400 block">{item.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                    <div className="my-1.5 border-t border-[var(--border-subtle)]" />
                    <div className="px-3 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Calculators & Intelligence
                    </div>
                    {toolLinks.map(tool => {
                      const Icon = tool.icon;
                      const active = location.pathname === tool.path;
                      return (
                        <Link
                          key={tool.path}
                          to={tool.path}
                          role="menuitem"
                          className={`flex items-start gap-3 p-3 rounded-xl transition-colors min-h-[44px] ${
                            active
                              ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                              : 'hover:bg-white/5 text-slate-200 border border-transparent'
                          }`}
                        >
                          <div className="p-2 rounded-lg card-level-1 text-cyan-400 shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-semibold block">{tool.label}</span>
                            <span className="text-[12px] text-slate-400 block">{tool.desc}</span>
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
              className={`relative min-h-[40px] px-2.5 py-2 rounded-[10px] text-[13px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                location.pathname === '/garage'
                  ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 hidden 2xl:block shrink-0" />
              <span>Garage</span>
              {shortlistIds.length > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 inline-flex items-center justify-center tabular-nums">
                  {shortlistIds.length}
                </span>
              )}
            </Link>
          </nav>

          {/* Action Controls (min 44px touch targets) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open Global Search"
              className="min-h-[44px] min-w-[44px] px-3 rounded-[10px] text-[13px] font-medium text-slate-300 bg-[#0D1422] border border-[var(--border-subtle)] hover:border-[var(--border-medium)] flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Global Search (Cmd + K)"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden 2xl:inline">Search cars...</span>
              <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[11px] text-slate-400 rounded bg-white/5 border border-[var(--border-subtle)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setIsAIAdvisorOpen(true)}
              aria-label="Open DriveIQ AI Advisor"
              className="min-h-[44px] px-3 rounded-[10px] text-[13px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Bot className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">AI Advisor</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              className="min-w-[44px] min-h-[44px] rounded-[10px] flex items-center justify-center text-slate-300 bg-[#0D1422] border border-[var(--border-subtle)] hover:border-[var(--border-medium)] transition-colors shrink-0 cursor-pointer"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
            </button>

            <Link
              to="/garage"
              aria-label="My Garage Dashboard"
              className="hidden sm:flex xl:hidden min-w-[44px] min-h-[44px] rounded-[10px] items-center justify-center text-slate-300 bg-[#0D1422] border border-[var(--border-subtle)] hover:border-[var(--border-medium)] transition-colors shrink-0"
              title="My Garage Dashboard"
            >
              <User className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(prev => !prev)}
              aria-label="Open Navigation Menu"
              aria-expanded={isMobileDrawerOpen}
              className="xl:hidden min-w-[44px] min-h-[44px] rounded-[10px] flex items-center justify-center text-slate-300 bg-[#0D1422] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors shrink-0 cursor-pointer"
            >
              {isMobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Down Full Navigation Drawer */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="xl:hidden fixed inset-x-0 top-[72px] bottom-[64px] z-30 bg-[#080D18]/98 backdrop-blur-lg border-b border-[var(--border-subtle)] overflow-y-auto p-4 sm:p-5 space-y-6"
          >
            <div className="space-y-3">
              <span className="type-meta font-semibold uppercase tracking-wider text-slate-400 px-1">
                Core Platform
              </span>
              <div className="grid grid-cols-2 gap-3">
                {[...primaryLinks, ...discoverLinks, { path: '/garage', label: 'My Garage', icon: Bookmark, badge: shortlistIds.length }].map(link => {
                  const Icon = link.icon;
                  const active =
                    location.pathname === link.path ||
                    (link.path === '/manufacturers' && location.pathname.startsWith('/manufacturers/'));
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                          : 'card-level-1 text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span className="truncate">{link.label}</span>
                      </span>
                      {'badge' in link && link.badge !== undefined && link.badge > 0 && (
                        <span className="min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#2563EB] text-white inline-flex items-center justify-center tabular-nums">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="type-meta font-semibold uppercase tracking-wider text-slate-400 px-1">
                Calculators & Intelligence
              </span>
              <div className="space-y-2.5">
                {toolLinks.map(tool => {
                  const Icon = tool.icon;
                  const active = location.pathname === tool.path;
                  return (
                    <Link
                      key={tool.path}
                      to={tool.path}
                      className={`min-h-[52px] p-3.5 rounded-xl border flex items-center gap-3 transition-colors ${
                        active
                          ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                          : 'card-level-1 text-slate-200'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-[#080D18] border border-[var(--border-subtle)] text-cyan-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold block">{tool.label}</span>
                        <span className="type-meta text-slate-400 block">{tool.desc}</span>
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
