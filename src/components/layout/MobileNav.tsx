import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Compass, Sliders, Car, GitCompare, Bookmark } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const { shortlistIds, compareIds } = useApp();

  const mobileItems = [
    { path: '/', label: 'Home', icon: Compass },
    { path: '/find-my-car', label: 'Finder', icon: Sliders, highlight: true },
    { path: '/cars', label: 'Cars', icon: Car },
    { path: '/compare', label: 'Compare', icon: GitCompare, badge: compareIds.length },
    { path: '/garage', label: 'Garage', icon: Bookmark, badge: shortlistIds.length }
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="xl:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D1422]/95 backdrop-blur-md border-t border-[var(--border-subtle)] px-2 py-1.5 flex items-center justify-around"
    >
      {mobileItems.map(item => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={`relative flex flex-col items-center justify-center gap-1 min-w-[60px] min-h-[48px] px-2 rounded-xl transition-colors ${
              isActive
                ? 'text-cyan-400 font-semibold'
                : item.highlight
                ? 'text-emerald-400 font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold bg-[#2563EB] text-white flex items-center justify-center tabular-nums">
                  {item.badge}
                </span>
              )}
            </div>
            <span className="text-[11px] leading-none">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
