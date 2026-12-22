import { ENTERING_ANIMATION_DURATION } from '../animations';
import { toast } from '../toast-fns';
import { toastStore } from '../toast-store';
import { resetToastStore, titlesIn } from './test-utils';

const options = {
  id: 'job',
  loading: 'Pending',
  success: (value: string) => value,
  error: 'Failed',
  duration: 500,
};

describe('promise ownership', () => {
  beforeEach(() => {
    jest.clearAllTimers();
    resetToastStore();
  });

  it.each(['older first', 'newer first'])(
    'observes both requests but only commits the latest (%s)',
    async (order) => {
      toastStore.registerChannel('sheet');
      const older = Promise.withResolvers<string>();
      const newer = Promise.withResolvers<string>();
      const error = jest.fn(() => 'Outdated');
      const onAutoClose = jest.fn();
      toast.promise(older.promise, { ...options, toasterId: 'sheet', error });
      toast.promise(newer.promise, { ...options, onAutoClose });
      if (order === 'older first') {
        older.reject('stale');
        await Promise.resolve();
        expect(titlesIn('sheet')).toEqual(['Pending']);
      }
      newer.resolve('Done');
      await Promise.resolve();
      if (order === 'newer first') {
        older.reject('stale');
        await Promise.resolve();
      }
      expect(error).not.toHaveBeenCalled();
      expect(titlesIn('sheet')).toEqual(['Done']);
      expect(Object.keys(toastStore.getSnapshot().toastTimers)).toHaveLength(1);
      jest.advanceTimersByTime(ENTERING_ANIMATION_DURATION + options.duration);
      expect(onAutoClose).toHaveBeenCalledTimes(1);
      expect(titlesIn('sheet')).toEqual([]);
    }
  );

  describe.each(['dismiss', 'dismiss all', 'evict', 'teardown'])(
    'after %s and ID reuse',
    (reason) => {
      it.each(['resolve', 'reject'])('ignores late %s', async (outcome) => {
        const unmount = toastStore.registerChannel('sheet');
        toastStore.setConfig({ visibleToasts: 1 }, 'sheet');
        const success = jest.fn(() => 'Stale');
        const error = jest.fn(() => 'Stale');

        const pending = Promise.withResolvers<string>();
        toast.promise(pending.promise, {
          ...options,
          success,
          error,
          toasterId: 'sheet',
        });
        if (reason === 'dismiss') toast.dismiss(options.id);
        if (reason === 'dismiss all') toast.dismiss();
        if (reason === 'evict') toast('Other', { toasterId: 'sheet' });
        if (reason === 'teardown') {
          unmount();
          jest.advanceTimersByTime(1);
        }
        expect(toastStore.getSnapshot().toastsById.has(options.id)).toBe(false);
        toast('Replacement', { id: options.id });
        if (outcome === 'resolve') pending.resolve('old');
        else pending.reject('old');
        await Promise.resolve();
        expect(titlesIn()).toEqual(['Replacement']);

        expect(success).not.toHaveBeenCalled();
        expect(error).not.toHaveBeenCalled();
      });
    }
  );

  it('cancels the old timer when a regular toast becomes a promise', async () => {
    const pending = Promise.withResolvers<string>();
    toast('Timed', { id: options.id, duration: 50 });
    toast.promise(pending.promise, options);
    jest.advanceTimersByTime(10000);
    expect(titlesIn()).toEqual(['Pending']);
    pending.reject('oops');
    await Promise.resolve();
    expect(titlesIn()).toEqual(['Failed']);
    jest.advanceTimersByTime(ENTERING_ANIMATION_DURATION + options.duration);
    expect(titlesIn()).toEqual([]);
  });

  it('clears loading metadata on a regular update and ignores late success', async () => {
    toast.promise(Promise.resolve('old'), options);
    toast('Replacement', { id: options.id, duration: 100 });
    expect(
      toastStore.getSnapshot().toastsById.get(options.id)?.promiseOptions
    ).toBeUndefined();
    await Promise.resolve();
    expect(titlesIn()).toEqual(['Replacement']);
    jest.advanceTimersByTime(ENTERING_ANIMATION_DURATION + 100);
    expect(titlesIn()).toEqual([]);
  });

  it.each(['success', 'error'])(
    'respects dismissal inside the %s callback',
    async (outcome) => {
      const dismiss = () => {
        toast.dismiss(options.id);
        return 'Stale';
      };
      toast.promise(
        outcome === 'success' ? Promise.resolve('ok') : Promise.reject('oops'),
        { ...options, success: dismiss, error: dismiss }
      );
      await Promise.resolve();
      expect(titlesIn()).toEqual([]);
    }
  );
});
