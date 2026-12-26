import React, { useState } from 'react';
import { Menu, Settings, X, Download } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

const ShieldCrestMark: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="h-6 w-6 shrink-0 text-[#18d2ff] drop-shadow-[0_0_8px_rgba(24,210,255,0.55)]"
  >
    <path
      d="M12 2.2L4.2 5.4v5.7c0 5.1 3.3 9.3 7.8 10.7 4.5-1.4 7.8-5.6 7.8-10.7V5.4L12 2.2Z"
      fill="rgba(24, 210, 255, 0.1)"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M12 5L6.8 7.1v4c0 3.5 2.2 6.5 5.2 7.6 3-1.1 5.2-4.1 5.2-7.6v-4L12 5Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
      opacity="0.82"
    />
    <circle cx="12" cy="11.6" r="1.9" fill="currentColor" />
  </svg>
);

interface TopBarProps {
  activeSection: string;
  onOpenSettings: () => void;
  onDownloadResume: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onOpenSettings,
  onDownloadResume,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#03070d]/90 backdrop-blur-md border-b border-cyan-400/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 h-12 flex items-center justify-between gap-4">
          {/* Left brand */}
          <a
            href="#home"
            className="flex items-center gap-2 shrink-0 whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18d2ff] rounded-md"
          >
            <ShieldCrestMark />
            <span className="whitespace-nowrap text-[15px] font-bold text-white tracking-tight">
              {PROFILE.name}
            </span>
          </a>

          {/* Center nav — visible at md: and up */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-between flex-1 max-w-[680px] mx-4 lg:mx-8 gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-1.5 py-1 text-[11.5px] lg:text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18d2ff] rounded ${
                    isActive
                      ? 'text-[#18d2ff]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-1 -bottom-[10px] h-[2px] bg-[#18d2ff] rounded-full shadow-[0_0_8px_#18d2ff]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right utility icons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open telemetry and display settings"
              title="Telemetry Settings"
              className="w-8 h-8 rounded-md text-slate-300 hover:text-[#18d2ff] hover:bg-[#08111e] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18d2ff] cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              title="Menu"
              className="w-8 h-8 rounded-md text-slate-300 hover:text-[#18d2ff] hover:bg-[#08111e] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18d2ff] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over navigation drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation drawer"
        >
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full bg-[#060f1c] border-l border-cyan-400/20 p-5 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-cyan-400/12">
                <div className="flex items-center gap-2">
                  <ShieldCrestMark />
                  <span className="whitespace-nowrap text-sm font-bold text-white">
                    {PROFILE.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-8 h-8 rounded-lg bg-[#08111e] border border-cyan-400/15 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#18d2ff]/12 text-[#18d2ff] border border-[#18d2ff]/25'
                          : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-cyan-400/12 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onDownloadResume();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-[#18d2ff] text-[#03070d] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-cyan-300 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenSettings();
                }}
                className="w-full py-2 px-4 rounded-lg bg-[#08111e] border border-cyan-400/20 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 hover:border-[#18d2ff]/45 transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                Telemetry Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
