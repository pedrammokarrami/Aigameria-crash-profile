import React from 'react';
import { RotateCcw } from 'lucide-react';
import { TOP_MENU_TABS, type TopMenuTabId } from '../utils/menuState';

interface TopBarProps {
  activeTab: TopMenuTabId;
  onSelectTab: (tab: TopMenuTabId) => void;
  onResetMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  onResetMenu,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#c97a2b]/70 bg-[#08172b]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Crash 1 Chunky Title Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('profile');
          }}
          className="font-display text-xl sm:text-2xl tracking-wide text-[#ffb81c] crash-title-shadow whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd452]"
        >
          Crash Profile
        </a>

        {/* Zone 2: Single-line Crash 1 Top Menu Links (md+) */}
        <nav aria-label="Primary game menu" className="hidden md:flex items-center gap-6">
          {TOP_MENU_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[40px] px-2 py-1.5 font-display text-base tracking-wide transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer crash-label-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452] ${
                  isActive
                    ? 'scale-[1.04] text-[#ffd452]'
                    : 'text-[#fff3d6]/85 hover:text-[#ff9d1c]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-0 h-1 rounded-full transition-opacity duration-150 ${
                    isActive ? 'bg-[#ff6b00] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Crash Arcade Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onResetMenu}
            className="crash-btn-orange inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-1.5 font-display text-sm tracking-wide text-[#fff9eb] crash-label-shadow transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
