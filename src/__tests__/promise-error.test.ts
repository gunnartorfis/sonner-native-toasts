import { ENTERING_ANIMATION_DURATION } from '../animations';
import { toast } from '../toast-fns';
import { toastStore } from '../toast-store';
import { resetToastStore, titlesIn } from './test-utils';

const options = {
  id: 'upload',
  loading: 'Uploading',
  success: () => 'Done',
  duration: 500,
};
const fail = () => {
  throw new Error('Could not format error');
};

describe('promise error titles', () => {
  beforeEach(() => {
    resetToastStore();
    jest.clearAllTimers();
  });

  it.each(['task', 'success callback'])(
    'uses a timed fallback when the %s and error callback both throw',
    async (source) => {
      const failure = new Error(source);
      const error = jest.fn(fail);
      const onAutoClose = jest.fn();
      const task =
        source === 'task' ? Promise.reject(failure) : Promise.resolve();
      toast.promise(task, {
        ...options,
        success: () => {
          throw failure;
        },
        error,
        onAutoClose,
        styles: { error: { title: { color: 'red' } } },
      });
      await Promise.resolve();
      expect(error).toHaveBeenCalledTimes(1);
      expect(error).toHaveBeenCalledWith(failure);
      const entry = toastStore.getSnapshot().toastsById.get(options.id);
      expect(entry).toMatchObject({
        title: 'Error',
        variant: 'error',
        styles: { title: { color: 'red' } },
      });
      expect(entry?.promiseOptions).toBeUndefined();
      jest.advanceTimersByTime(
        ENTERING_ANIMATION_DURATION + options.duration - 1
      );
      expect(onAutoClose).not.toHaveBeenCalled();
      jest.advanceTimersByTime(1);
      expect(onAutoClose).toHaveBeenCalledTimes(1);
      expect(titlesIn()).toEqual([]);
    }
  );

  it.each(['Upload failed', () => 'Upload failed'])(
    'preserves a valid error title (%p)',
    async (error) => {
      toast.promise(Promise.reject('offline'), { ...options, error });
      await Promise.resolve();
      expect(titlesIn()).toEqual(['Upload failed']);
    }
  );

  it('keeps an infinite fallback untimed', async () => {
    toast.promise(Promise.reject('offline'), {
      ...options,
      error: fail,
      duration: Infinity,
    });
    await Promise.resolve();
    expect(titlesIn()).toEqual(['Error']);
    expect(Object.keys(toastStore.getSnapshot().toastTimers)).toHaveLength(0);
  });

  it('does not revive a toast dismissed by a throwing formatter', async () => {
    toast.promise(Promise.reject('offline'), {
      ...options,
      error: () => {
        toast.dismiss(options.id);
        return fail();
      },
    });
    await Promise.resolve();
    expect(titlesIn()).toEqual([]);
  });
});
