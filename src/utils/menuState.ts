export type TopMenuTabId = 'profile' | 'island' | 'crates' | 'options';

export type SideMenuItemId =
  | 'character'
  | 'traits'
  | 'searches'
  | 'inventory'
  | 'save-slot';

export interface TopMenuTab {
  id: TopMenuTabId;
  label: string;
}

export interface SideMenuItem {
  id: SideMenuItemId;
  label: string;
  slotTag: string;
}

export const TOP_MENU_TABS: TopMenuTab[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'island', label: 'Island' },
  { id: 'crates', label: 'Crates' },
  { id: 'options', label: 'Options' },
];

export const SIDE_MENU_ITEMS: SideMenuItem[] = [
  { id: 'character', label: 'Character', slotTag: 'SLOT-01' },
  { id: 'traits', label: 'Traits', slotTag: 'SLOT-02' },
  { id: 'searches', label: 'Searches', slotTag: 'SLOT-03' },
  { id: 'inventory', label: 'Crates', slotTag: 'SLOT-04' },
  { id: 'save-slot', label: 'Save Slot', slotTag: 'SLOT-05' },
];

export function stepSideMenu(
  current: SideMenuItemId,
  direction: 'up' | 'down'
): SideMenuItemId {
  const index = SIDE_MENU_ITEMS.findIndex((item) => item.id === current);
  if (index === -1) return SIDE_MENU_ITEMS[0].id;
  const delta = direction === 'down' ? 1 : -1;
  const nextIndex = (index + delta + SIDE_MENU_ITEMS.length) % SIDE_MENU_ITEMS.length;
  return SIDE_MENU_ITEMS[nextIndex].id;
}

export function cycleTopMenu(current: TopMenuTabId): TopMenuTabId {
  const index = TOP_MENU_TABS.findIndex((tab) => tab.id === current);
  if (index === -1) return TOP_MENU_TABS[0].id;
  return TOP_MENU_TABS[(index + 1) % TOP_MENU_TABS.length].id;
}

export function getActiveSlotSummary(
  topTab: TopMenuTabId,
  sideItem: SideMenuItemId
): { slotCode: string; label: string } {
  const top = TOP_MENU_TABS.find((t) => t.id === topTab) ?? TOP_MENU_TABS[0];
  const side = SIDE_MENU_ITEMS.find((s) => s.id === sideItem) ?? SIDE_MENU_ITEMS[0];
  return {
    slotCode: side.slotTag,
    label: `${top.label} · ${side.label}`,
  };
}
