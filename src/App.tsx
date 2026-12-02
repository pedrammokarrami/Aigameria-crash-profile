import { useCallback, useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { CrashMenuList } from './components/CrashMenuList';
import { CenterSquareSlot } from './components/CenterSquareSlot';
import { CrashActionDock } from './components/CrashActionDock';
import {
  TOP_MENU_TABS,
  cycleTopMenu,
  getActiveSlotSummary,
  stepSideMenu,
  type SideMenuItemId,
  type TopMenuTabId,
} from './utils/menuState';
import { playCrateBlip } from './utils/soundFx';

const ISLAND_BACKDROP = '/src/assets/images/crash1_island_backdrop_1796253501582.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<TopMenuTabId>('profile');
  const [activeMenuItem, setActiveMenuItem] = useState<SideMenuItemId>('character');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [confirmedFlash, setConfirmedFlash] = useState<boolean>(false);
  const [backdropFailed, setBackdropFailed] = useState<boolean>(false);

  const slotSummary = getActiveSlotSummary(activeTab, activeMenuItem);

  const handleSelectTopTab = useCallback(
    (tab: TopMenuTabId) => {
      setActiveTab(tab);
      playCrateBlip(soundEnabled, 'nav');
    },
    [soundEnabled]
  );

  const handleSelectMenuItem = useCallback(
    (item: SideMenuItemId) => {
      setActiveMenuItem(item);
      playCrateBlip(soundEnabled, 'nav');
    },
    [soundEnabled]
  );

  const handleStepMenu = useCallback(
    (dir: 'up' | 'down') => {
      setActiveMenuItem((prev) => stepSideMenu(prev, dir));
      playCrateBlip(soundEnabled, 'nav');
    },
    [soundEnabled]
  );

  const handleConfirm = useCallback(() => {
    setConfirmedFlash(true);
    playCrateBlip(soundEnabled, 'select');
    window.setTimeout(() => setConfirmedFlash(false), 180);
  }, [soundEnabled]);

  const handleNextTab = useCallback(() => {
    setActiveTab((prev) => cycleTopMenu(prev));
    playCrateBlip(soundEnabled, 'nav');
  }, [soundEnabled]);

  const handleResetMenu = useCallback(() => {
    setActiveTab('profile');
    setActiveMenuItem('character');
    playCrateBlip(soundEnabled, 'reset');
  }, [soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playCrateBlip(true, 'select');
      }
      return next;
    });
  }, []);

  // Classic console-menu keyboard support (ArrowUp / ArrowDown / Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleStepMenu('up');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleStepMenu('down');
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        handleConfirm();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStepMenu, handleConfirm]);

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-[#071324] text-[#fff8ea]">
      {/* Sunlit N. Sanity Beach / Jungle Backdrop with Measured Contrast Scrim */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {!backdropFailed && (
          <img
            src={ISLAND_BACKDROP}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="h-full w-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071324]/75 via-[#071324]/60 to-[#050e1c]/90" />
      </div>

      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTopTab}
        onResetMenu={handleResetMenu}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        {/* Compact Mobile Top Menu Switcher (md:hidden) */}
        <nav
          aria-label="Mobile game menu tabs"
          className="crash-wood-panel mb-5 grid grid-cols-4 gap-1.5 rounded-xl p-1.5 md:hidden"
        >
          {TOP_MENU_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTopTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[42px] rounded-lg px-2 font-display text-xs tracking-wide transition-colors cursor-pointer crash-label-shadow ${
                  active
                    ? 'crash-btn-orange text-[#fffdf5]'
                    : 'text-[#ffe8ba] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Responsive 3-Zone Crash 1 Menu Shell: Left Menu · Center 1:1 Square Slot · Right Controls */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Zone: Crash 1 Island Menu */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            <CrashMenuList
              activeItem={activeMenuItem}
              onSelectItem={handleSelectMenuItem}
            />
          </div>

          {/* Center Zone: Clean 1:1 Square Frame Reserved for Future Code */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <CenterSquareSlot
              slotCode={slotSummary.slotCode}
              activeLabel={slotSummary.label}
              confirmedFlash={confirmedFlash}
            />
          </div>

          {/* Right Zone: Crash 1 Action Buttons */}
          <div className="order-3 lg:col-span-3">
            <CrashActionDock
              slotCode={slotSummary.slotCode}
              activeLabel={slotSummary.label}
              soundEnabled={soundEnabled}
              onConfirm={handleConfirm}
              onNextTab={handleNextTab}
              onStepMenu={handleStepMenu}
              onToggleSound={handleToggleSound}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
