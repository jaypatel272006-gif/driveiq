import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Cpu, Sliders, DollarSign, Calculator } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D1422] border-t border-[var(--border-subtle)] text-slate-400 py-12 lg:py-16 pb-28 xl:pb-16">
      <div className="driveiq-container space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                DRIVE<span className="text-cyan-400">IQ</span>
              </span>
            </Link>
            <p className="type-body text-sm text-slate-400">
              Automotive Intelligence Platform — compare real specs, running costs, safety ratings, and match your ideal trim.
            </p>
            <div className="flex items-center gap-2 type-meta text-cyan-400 font-medium">
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              <span>DriveIQ Engine v4.2.0 • India Edition</span>
            </div>
          </div>

          {/* Intelligence Tools */}
          <div className="space-y-3">
            <h4 className="type-meta font-bold uppercase tracking-wider text-white">Intelligence Tools</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/find-my-car" className="hover:text-cyan-400 transition-colors inline-flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" /> AI Car Finder Wizard
                </Link>
              </li>
              <li><Link to="/launches" className="hover:text-cyan-400 transition-colors">Recently Launched Cars</Link></li>
              <li><Link to="/manufacturers" className="hover:text-cyan-400 transition-colors">Browse by Manufacturer</Link></li>
              <li><Link to="/compare" className="hover:text-cyan-400 transition-colors">3-Car Comparison</Link></li>
              <li><Link to="/variants" className="hover:text-cyan-400 transition-colors">Exact Variant Matcher</Link></li>
              <li><Link to="/ev" className="hover:text-cyan-400 transition-colors">EV Range & Savings Hub</Link></li>
              <li><Link to="/used" className="hover:text-cyan-400 transition-colors">New vs Used Verdict</Link></li>
            </ul>
          </div>

          {/* Financial Calculators */}
          <div className="space-y-3">
            <h4 className="type-meta font-bold uppercase tracking-wider text-white">Calculators & Analytics</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/ownership" className="hover:text-cyan-400 transition-colors inline-flex items-center gap-2">
                  <Calculator className="w-3.5 h-3.5 text-emerald-400" /> Total Cost of Ownership
                </Link>
              </li>
              <li>
                <Link to="/finance" className="hover:text-cyan-400 transition-colors inline-flex items-center gap-2">
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" /> Finance & EMI Studio
                </Link>
              </li>
              <li>
                <Link to="/safety" className="hover:text-cyan-400 transition-colors inline-flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Safety Intelligence
                </Link>
              </li>
              <li><Link to="/resale" className="hover:text-cyan-400 transition-colors">7-Year Resale Predictor</Link></li>
              <li><Link to="/garage" className="hover:text-cyan-400 transition-colors">My Garage Journey</Link></li>
            </ul>
          </div>

          {/* Platform Info & Admin */}
          <div className="space-y-3">
            <h4 className="type-meta font-bold uppercase tracking-wider text-white">Platform Information</h4>
            <p className="type-meta text-slate-400 leading-relaxed">
              All prices, specifications, and safety ratings are based on manufacturer specs and Indian automotive datasets. Estimates support purchase research.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-2 type-meta">
              <Link to="/admin" className="text-slate-300 hover:text-cyan-400 underline underline-offset-4">
                Admin Portal
              </Link>
              <Link to="/admin/vehicle-images" className="text-cyan-400 hover:underline underline-offset-4">
                Images Studio
              </Link>
              <Link to="/admin/database-health" className="text-emerald-400 hover:underline underline-offset-4">
                DB Health
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-6 flex flex-col sm:flex-row items-center justify-between type-meta text-slate-400 gap-3 text-center sm:text-left">
          <span>© {new Date().getFullYear()} DriveIQ. All rights reserved.</span>
          <span>Precision tools for Indian car buyers</span>
        </div>
      </div>
    </footer>
  );
};
