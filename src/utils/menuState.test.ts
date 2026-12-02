import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cycleTopMenu,
  getActiveSlotSummary,
  SIDE_MENU_ITEMS,
  stepSideMenu,
} from './menuState';

test('stepSideMenu wraps cleanly up and down', () => {
  assert.equal(stepSideMenu('character', 'down'), 'traits');
  assert.equal(stepSideMenu('save-slot', 'down'), 'character');
  assert.equal(stepSideMenu('character', 'up'), 'save-slot');
  assert.equal(stepSideMenu('traits', 'up'), 'character');
  assert.equal(SIDE_MENU_ITEMS.length, 5);
});

test('cycleTopMenu advances through top Crash menu tabs', () => {
  assert.equal(cycleTopMenu('profile'), 'island');
  assert.equal(cycleTopMenu('island'), 'crates');
  assert.equal(cycleTopMenu('crates'), 'options');
  assert.equal(cycleTopMenu('options'), 'profile');
});

test('getActiveSlotSummary formats clean center slot label', () => {
  assert.deepEqual(getActiveSlotSummary('profile', 'character'), {
    slotCode: 'SLOT-01',
    label: 'Profile · Character',
  });
  assert.deepEqual(getActiveSlotSummary('crates', 'save-slot'), {
    slotCode: 'SLOT-05',
    label: 'Crates · Save Slot',
  });
});
