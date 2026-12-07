import { act } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import { withTiming } from 'react-native-reanimated';
import { toast } from '../toast-fns';
import { Toaster } from '../toaster';
import { createToasterHarness, resetToastStore, titlesIn } from './test-utils';

// Swipes with `swipeDirections`: fires the handlers the toast registered on its
// latest Pan gesture, as a finger would, then finishes the exit animation by
// calling the callback the toast passed to withTiming (the mock never runs it).

type PanEvent = { translationX: number; translationY: number };
type PanHandlers = {
  onBegin: () => void;
  onChange: (event: PanEvent) => void;
  onFinalize: () => void;
};

const latestPanHandlers = (): PanHandlers => {
  const results = (Gesture.Pan as unknown as jest.Mock).mock.results;
  const chainable = results[results.length - 1]?.value as Record<
    keyof PanHandlers,
    jest.Mock
  >;
  const handler = (name: keyof PanHandlers) => {
    const calls = chainable[name].mock.calls;
    return calls[calls.length - 1]?.[0];
  };
  return {
    onBegin: handler('onBegin'),
    onChange: handler('onChange'),
    onFinalize: handler('onFinalize'),
  };
};

/** Swipes along the path of translations, then finishes any exit animation */
const swipe = (path: PanEvent[]) => {
  const { onBegin, onChange, onFinalize } = latestPanHandlers();
  const withTimingMock = withTiming as unknown as jest.Mock;
  withTimingMock.mockClear();
  act(() => {
    onBegin();
    for (const event of path) {
      onChange(event);
    }
    onFinalize();
  });
  const exits = withTimingMock.mock.calls.filter(
    (call) => typeof call[2] === 'function'
  );
  act(() => {
    for (const [, , onExited] of exits) {
      (onExited as (isDone: boolean) => void)(true);
    }
  });
  return exits.map(([exitTo]) => exitTo as number);
};

describe('swipeDirections', () => {
  const { render, cleanup } = createToasterHarness();

  beforeEach(() => {
    resetToastStore();
    jest.clearAllTimers();
  });
  afterEach(cleanup);

  it.each([
    ['right', { translationX: 150, translationY: 10 }, 375],
    ['left', { translationX: -150, translationY: -10 }, -375],
    ['bottom', { translationX: 5, translationY: 40 }, 812],
    ['top', { translationX: -5, translationY: -40 }, -812],
  ] as const)('dismisses a toast swiped %s', (_, movement, exitTo) => {
    render(<Toaster swipeDirections={['top', 'right', 'bottom', 'left']} />);
    act(() => {
      toast('a');
    });

    // The first event of a pan can come without movement
    const exits = swipe([{ translationX: 0, translationY: 0 }, movement]);

    expect(exits).toEqual([exitTo]);
    expect(titlesIn()).toEqual([]);
  });

  it('keeps a toast swiped in a direction that is not listed, and its timer runs on', () => {
    render(<Toaster swipeDirections={['right']} />);
    act(() => {
      toast('a', { duration: 1000 });
    });

    const exits = swipe([{ translationX: -200, translationY: 0 }]);

    expect(exits).toEqual([]);
    expect(titlesIn()).toEqual(['a']);
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(titlesIn()).toEqual([]);
  });

  it('keeps a toast after a short swipe', () => {
    render(<Toaster swipeDirections={['top', 'right', 'bottom', 'left']} />);
    act(() => {
      toast('a');
    });

    const exits = swipe([{ translationX: 30, translationY: 2 }]);

    expect(exits).toEqual([]);
    expect(titlesIn()).toEqual(['a']);
  });
});
