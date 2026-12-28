import { act } from 'react';
import { ENTERING_ANIMATION_DURATION } from '../animations';
import { toast } from '../toast-fns';
import { toastStore } from '../toast-store';
import { Toaster } from '../toaster';
import { createToasterHarness, resetToastStore, titlesIn } from './test-utils';

describe('toast identity', () => {
  const { render, cleanup } = createToasterHarness();

  beforeEach(() => {
    resetToastStore();
    jest.clearAllTimers();
  });
  afterEach(cleanup);

  it('skips occupied numeric IDs and updates only an exact match', () => {
    toast('first', { id: 1 });
    toast('second', { id: 2 });
    const id = toast('automatic');
    toast('updated', { id: 1 });

    expect(id).toBe(3);
    expect(titlesIn()).toEqual(['updated', 'second', 'automatic']);
  });

  it('ignores late dismissals of automatic IDs after dismissing all', () => {
    const oldId = toast('old');
    toast.dismiss();
    toast('new');
    toast.dismiss(oldId);
    expect(titlesIn()).toEqual(['new']);
  });

  it('isolates numeric and string timers, refs and heights across channels', () => {
    toastStore.registerChannel('sheet');
    toast('number', { id: 0, duration: 200 });
    toast('string', { id: '0', toasterId: 'sheet', duration: 500 });
    toastStore.setToastHeight(0, 60);
    toastStore.setToastHeight('0', 80);
    const snapshot = toastStore.getSnapshot();
    expect(new Set(Object.values(snapshot.toastRefs)).size).toBe(2);
    expect(Object.values(snapshot.toastHeights)).toEqual([60, 80]);

    jest.advanceTimersByTime(ENTERING_ANIMATION_DURATION + 200);
    expect(titlesIn()).toEqual([]);
    expect(titlesIn('sheet')).toEqual(['string']);
    const remainingRefs = Object.values(toastStore.getSnapshot().toastRefs);
    expect(remainingRefs).toHaveLength(1);
    expect(remainingRefs[0]).toBe(Object.values(snapshot.toastRefs)[1]);
    expect(Object.values(toastStore.getSnapshot().toastHeights)).toEqual([80]);
    jest.advanceTimersByTime(300);
    expect(titlesIn('sheet')).toEqual([]);
  });

  it('preserves the string toast component when its numeric sibling leaves', () => {
    const Content = () => null;
    const renderer = render(<Toaster position="bottom-center" />);
    act(() => {
      toast('number', { id: 1 });
      toast.custom(<Content />, { id: '1' });
    });
    const original = renderer.root.findByType(Content);
    act(() => {
      toast.dismiss(1);
    });
    expect(renderer.root.findByType(Content)).toBe(original);
  });
});
