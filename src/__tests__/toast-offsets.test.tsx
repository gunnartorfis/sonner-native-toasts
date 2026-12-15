import { act } from 'react';
import { calculateToastPosition } from '../position-utils';
import { toast } from '../toast-fns';
import { toastStore } from '../toast-store';
import { Toaster } from '../toaster';
import type { ToastPosition } from '../types';
import { createToasterHarness, resetToastStore } from './test-utils';

type PositionArgs = Parameters<typeof calculateToastPosition>[0];

// Latest arguments each rendered Toast passes to the offset calculation.
const mockPositionArgs = new Map<string | number, PositionArgs>();
jest.mock('../use-toast-position', () => {
  const actual = jest.requireActual('../use-toast-position');
  return {
    ...actual,
    useToastPosition: (args: PositionArgs & { id: string | number }) => {
      mockPositionArgs.set(args.id, args);
      return actual.useToastPosition(args);
    },
  };
});

const GAP = 10;

describe('offsets of toasts with different heights', () => {
  const { render, cleanup } = createToasterHarness();

  beforeEach(() => {
    resetToastStore();
    mockPositionArgs.clear();
    jest.clearAllTimers();
  });
  afterEach(cleanup);

  const offsetsFor = (position: ToastPosition) => {
    render(<Toaster position={position} gap={GAP} />);
    act(() => {
      toast('Oldest', { id: 'oldest' });
      toast('Middle', { id: 'middle' });
      toast('Newest', { id: 'newest' });
    });
    act(() => {
      toastStore.setToastHeight('oldest', 40);
      toastStore.setToastHeight('middle', 60);
      toastStore.setToastHeight('newest', 100);
    });
    return ['newest', 'middle', 'oldest'].map((id) =>
      calculateToastPosition(mockPositionArgs.get(id)!)
    );
  };

  it('places each top-center toast below the newer toasts above it', () => {
    expect(offsetsFor('top-center')).toEqual([0, 110, 180]);
  });

  it('places each bottom-center toast above the newer toasts below it', () => {
    expect(offsetsFor('bottom-center')).toEqual([0, -110, -180]);
  });

  it.each([
    { position: 'top-center', expected: 110 },
    { position: 'bottom-center', expected: -110 },
  ] as const)(
    'counts the height of a toast with id 0 in $position',
    ({ position, expected }) => {
      render(<Toaster position={position} gap={GAP} />);
      act(() => {
        toast('Older', { id: 'older' });
        toast('Newer', { id: 0 });
      });
      act(() => {
        toastStore.setToastHeight('older', 40);
        toastStore.setToastHeight(0, 100);
      });

      expect(calculateToastPosition(mockPositionArgs.get('older')!)).toBe(
        expected
      );
    }
  );
});
