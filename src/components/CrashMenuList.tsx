import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SIDE_MENU_ITEMS, type SideMenuItemId } from '../utils/menuState';

interface CrashMenuListProps {
  activeItem: SideMenuItemId;
  onSelectItem: (id: SideMenuItemId) => void;
}

export const CrashMenuList: React.FC<CrashMenuListProps> = ({
  activeItem,
  onSelectItem,
}) => {
  return (
    <section
      aria-label="Island menu items"
      className="crash-wood-panel rounded-2xl p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#c97a2b]/45 pb-2.5">
        <h2 className="font-display text-lg tracking-wide text-[#ffd452] crash-label-shadow">
          Island Menu
        </h2>
        <span className="font-mono text-[11px] font-semibold text-[#ffe6a7]/80">
          {SIDE_MENU_ITEMS.findIndex((i) => i.id === activeItem) + 1}/{SIDE_MENU_ITEMS.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
        {SIDE_MENU_ITEMS.map((item) => {
          const isActive = item.id === activeItem;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item.id)}
              aria-pressed={isActive}
              className={`group flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452] ${
                isActive
                  ? 'crash-btn-orange scale-[1.02] text-[#fffdf5]'
                  : 'crash-btn-wood text-[#ffe8ba] hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <ChevronRight
                  className={`h-5 w-5 shrink-0 transition-transform duration-150 ${
                    isActive
                      ? 'animate-cursor-nudge text-[#fff8d6]'
                      : 'text-[#d98c3f] group-hover:text-[#ffd452]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate font-display text-base sm:text-lg tracking-wide crash-label-shadow">
                  {item.label}
                </span>
              </span>

              <span className="hidden xl:inline font-mono text-[11px] font-semibold text-[#fff3d6]/75 shrink-0">
                {item.slotTag}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
