import { ENTERING_ANIMATION_DURATION } from '../animations';
import { toast } from '../toast-fns';
import { toastStore } from '../toast-store';
import { resetToastStore, titlesIn } from './test-utils';

const sheet = { toasterId: 'sheet' };
describe('toasts queued during deferred channel teardown', () => {
  beforeEach(() => {
    resetToastStore();
    jest.clearAllTimers();
  });

  it.each(['different ID', 'reused ID', 'empty channel'])(
    'waits for the next mount with a fresh timer (%s)',
    (scenario) => {
      const unmount = toastStore.registerChannel('sheet');
      const retired = jest.fn();
      const closed = jest.fn();
      if (scenario !== 'empty channel') {
        toast('Old', {
          ...sheet,
          id: 'old',
          duration: 10,
          onDismiss: retired,
          onAutoClose: retired,
        });
        toastStore.setToastHeight('old', 80);
      }
      const oldRef = Object.values(toastStore.getSnapshot().toastRefs)[0];
      unmount();
      const id = scenario === 'reused ID' ? 'old' : 'new';
      toast('Queued', { ...sheet, id, duration: 100, onAutoClose: closed });
      jest.advanceTimersByTime(60000);

      expect(titlesIn('sheet')).toEqual(['Queued']);
      const snapshot = toastStore.getSnapshot();
      expect(Object.values(snapshot.toastTimers)).toHaveLength(0);
      expect(Object.values(snapshot.toastHeights)).toHaveLength(0);
      expect(Object.values(snapshot.toastRefs)).toHaveLength(1);
      expect(Object.values(snapshot.toastRefs)).not.toContain(oldRef);
      expect(snapshot.toastsById.get(id)?.onDismiss).toBeUndefined();
      expect(toastStore.shouldShowOverlayFor('sheet')).toBe(true);
      expect(retired).not.toHaveBeenCalled();
      toastStore.registerChannel('sheet');
      jest.advanceTimersByTime(ENTERING_ANIMATION_DURATION + 99);
      expect(closed).not.toHaveBeenCalled();
      jest.advanceTimersByTime(1);
      expect(closed).toHaveBeenCalledTimes(1);
      expect(titlesIn('sheet')).toEqual([]);
    }
  );

  it('leaves a dismissed ID free for a different channel before cleanup', () => {
    const unmount = toastStore.registerChannel('sheet');
    const id = toast('Old', sheet);
    unmount();
    toast.dismiss(id);
    toast('Root', { id });
    jest.advanceTimersByTime(1);
    expect(titlesIn()).toEqual(['Root']);
  });

  it('ignores the retiring host’s limit and duration for new arrivals', () => {
    const unmount = toastStore.registerChannel('sheet');
    toastStore.setConfig({ visibleToasts: 1, duration: 5 }, 'sheet');
    unmount();
    toast('One', sheet);
    toast('Two', sheet);
    jest.advanceTimersByTime(1);
    toastStore.registerChannel('sheet');
    jest.advanceTimersByTime(ENTERING_ANIMATION_DURATION + 10);
    expect(titlesIn('sheet')).toEqual(['One', 'Two']);
  });

  it('keeps the previous entries if the last host immediately remounts', () => {
    const first = toastStore.registerChannel('sheet');
    const second = toastStore.registerChannel('sheet');
    toast('Before', sheet);
    first();
    jest.advanceTimersByTime(1);
    second();
    toast('During', sheet);
    toastStore.registerChannel('sheet');
    jest.advanceTimersByTime(1);
    expect(titlesIn('sheet')).toEqual(['Before', 'During']);
  });

  it('retires an old promise that settles in the gap and preserves a new one', async () => {
    const unmount = toastStore.registerChannel('sheet');
    const options = {
      ...sheet,
      loading: 'Pending',
      success: (data: string) => data,
      error: 'Failed',
    };
    toast.promise(Promise.resolve('Old'), options);
    unmount();
    toast.promise(Promise.resolve('Queued'), options);
    await Promise.resolve();
    jest.advanceTimersByTime(60000);
    expect(titlesIn('sheet')).toEqual(['Queued']);
    toastStore.registerChannel('sheet');
    jest.advanceTimersByTime(60000);
    expect(titlesIn('sheet')).toEqual([]);
  });
});
