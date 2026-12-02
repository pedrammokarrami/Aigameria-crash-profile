import React from 'react';
import { ArrowDown, ArrowUp, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';

interface CrashActionDockProps {
  slotCode: string;
  activeLabel: string;
  soundEnabled: boolean;
  onConfirm: () => void;
  onNextTab: () => void;
  onStepMenu: (dir: 'up' | 'down') => void;
  onToggleSound: () => void;
}

export const CrashActionDock: React.FC<CrashActionDockProps> = ({
  slotCode,
  activeLabel,
  soundEnabled,
  onConfirm,
  onNextTab,
  onStepMenu,
  onToggleSound,
}) => {
  return (
    <aside
      aria-label="Menu controls"
      className="crash-ocean-panel rounded-2xl p-4 sm:p-5 space-y-4"
    >
      {/* Active Slot Indicator */}
      <div className="flex items-center justify-between border-b border-[#ffb81c]/25 pb-2.5">
        <span className="font-display text-lg tracking-wide text-[#ffd452] crash-label-shadow">
          Controls
        </span>
        <span className="font-mono text-xs font-semibold text-[#7dd3fc]">
          {slotCode}
        </span>
      </div>

      {/* Tactile Crash 1 Action Buttons */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <button
          type="button"
          onClick={onConfirm}
          className="crash-btn-orange flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-base tracking-wide text-[#fffdf5] crash-label-shadow transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452]"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          <span>Select</span>
        </button>

        <button
          type="button"
          onClick={onNextTab}
          className="crash-btn-wood flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-base tracking-wide text-[#ffe8ba] crash-label-shadow transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452]"
        >
          <SkipForward className="h-4 w-4" aria-hidden="true" />
          <span>Next Mode</span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="crash-btn-wood flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-base tracking-wide text-[#ffe8ba] crash-label-shadow transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452]"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-[#ffd452]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
          )}
          <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onStepMenu('up')}
            aria-label="Previous menu item"
            className="crash-btn-wood flex min-h-[48px] items-center justify-center rounded-xl text-[#ffe8ba] transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onStepMenu('down')}
            aria-label="Next menu item"
            className="crash-btn-wood flex min-h-[48px] items-center justify-center rounded-xl text-[#ffe8ba] transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd452]"
          >
            <ArrowDown className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Minimal Game State Readout */}
      <div className="rounded-xl border border-[#c97a2b]/40 bg-[#061222]/85 px-3.5 py-2.5 text-center">
        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
          Active Target
        </p>
        <p className="mt-0.5 font-display text-sm tracking-wide text-[#ffd452] crash-label-shadow">
          {activeLabel}
        </p>
      </div>
    </aside>
  );
};
