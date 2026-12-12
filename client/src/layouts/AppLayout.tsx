import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Archive,
  CheckSquare,
  GitCompare,
  Info,
  LayoutDashboard,
  Menu,
  PlusCircle,
  Sparkles,
  Wand2,
  X,
  FileBarChart2,
} from 'lucide-react';
import { useAnalysisContext } from '../hooks/useAnalysisContext';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRIMARY_NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyze', label: 'New Analysis', icon: PlusCircle },
  { to: '/results', label: 'Analysis Results', icon: FileBarChart2 },
  { to: '/compare', label: 'AI Tool Comparison', icon: GitCompare },
  { to: '/prompt-studio', label: 'Prompt Studio', icon: Wand2 },
  { to: '/reports', label: 'Saved Reports', icon: Archive },
  { to: '/test-cases', label: 'Test Cases', icon: CheckSquare },
  { to: '/about', label: 'About Project', icon: Info },
];

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Overview of your communication analyses and AI tool readiness',
  },
  '/analyze': {
    title: 'New Communication Analysis',
    subtitle: 'Specify your 6 communication requirements for Gemini-powered tool matching',
  },
  '/results': {
    title: 'Analysis Results',
    subtitle: 'Structured AI tool recommendations, workflow, and tailored prompt',
  },
  '/compare': {
    title: 'AI Tool Comparison',
    subtitle: 'Interactive qualitative capability matrix across 8 communication AI platforms',
  },
  '/prompt-studio': {
    title: 'Prompt Engineering Studio',
    subtitle: 'Compare Basic, Contextual, and 6-element Advanced communication prompts',
  },
  '/reports': {
    title: 'Saved Reports & History',
    subtitle: 'Browse, search, reopen, download, or delete saved recommendation reports',
  },
  '/test-cases': {
    title: 'Test Cases & Validation',
    subtitle: 'Five benchmark communication scenarios with human validation tracking',
  },
  '/about': {
    title: 'About CommuniSelect',
    subtitle: 'Case Study 13 — AI-Based Business Communication Tool Selector',
  },
};

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { apiHealth, savedReports } = useAnalysisContext();

  const pageMeta = PAGE_TITLES[location.pathname] || {
    title: 'CommuniSelect',
    subtitle: 'The right AI tool for every conversation.',
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="space-y-1 px-3">
      {PRIMARY_NAV.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-[#4169E1] text-white shadow-sm'
                  : 'text-[#778197] hover:bg-[#F8F9FC] hover:text-[#17233D]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-white' : 'text-[#778197]'}`}
                  />
                  <span>{item.label}</span>
                </span>
                {item.to === '/reports' && savedReports.length > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#E9E5FF] text-[#17233D]'
                    }`}
                  >
                    {savedReports.length}
                  </span>
                )}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#17233D] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[#E6E9F0] bg-white z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-[#E6E9F0]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4169E1] to-[#2e52c2] text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <Link to="/" className="text-base font-extrabold tracking-tight text-[#17233D]">
              CommuniSelect
            </Link>
            <p className="text-[11px] font-medium text-[#778197]">
              Case Study 13 • AI Selector
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4">{renderNavLinks()}</div>

        <div className="p-4 border-t border-[#E6E9F0] space-y-3">
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
                Gemini Engine
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  apiHealth?.geminiConfigured
                    ? 'bg-[#C8F169]/60 text-[#17233D]'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    apiHealth?.geminiConfigured ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                />
                {apiHealth === null
                  ? 'Offline'
                  : apiHealth.geminiConfigured
                  ? 'Connected'
                  : 'Key Needed'}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#778197] truncate">
              {apiHealth
                ? `Model: ${apiHealth.model}`
                : 'Start backend server on port 5001'}
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#17233D]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full border-r border-[#E6E9F0] flex flex-col z-10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6E9F0]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4169E1] text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="text-base font-extrabold text-[#17233D]">
                  CommuniSelect
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[#778197] hover:bg-[#F8F9FC]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
              {renderNavLinks(() => setMobileMenuOpen(false))}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 border-b border-[#E6E9F0] bg-white/90 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-lg border border-[#E6E9F0] p-2 text-[#17233D] hover:bg-[#F8F9FC]"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-[#17233D] truncate">
                  {pageMeta.title}
                </h1>
                <p className="text-xs sm:text-sm text-[#778197] truncate">
                  {pageMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/analyze"
                className="inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#3458c7] transition-colors"
              >
                <PlusCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Start New Analysis</span>
                <span className="sm:hidden">Analyze</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
