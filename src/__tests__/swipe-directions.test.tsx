import { act } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { toast } from '../toast-fns';
import { Toaster } from '../toaster';
import { createToasterHarness, resetToastStore, titlesIn } from './test-utils';

// Fire the latest Pan handlers, then finish any exit animation by calling
// the callback passed to withTiming (the mock never runs it).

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

type SwipeTransform = { translateX?: number; translateY?: number }[];

/**
 * The Pan handlers and the swipe offset of the toast's latest render. The mock
 * creates new shared values on every render, so both must come from the same
 * render to see the same values.
 */
const captureSwipe = () => {
  const handlers = latestPanHandlers();
  const transformOf = (fn: () => { transform?: SwipeTransform }) =>
    fn().transform;
  const swipeStyle = (useAnimatedStyle as unknown as jest.Mock).mock.calls
    .map(([fn]) => fn as () => { transform?: SwipeTransform })
    .reverse()
    .find((fn) => {
      const [x, y] = transformOf(fn) ?? [];
      return x?.translateX !== undefined && y?.translateY !== undefined;
    });
  if (!swipeStyle) {
    throw new Error('No toast with swipeDirections rendered');
  }
  const offset = () => {
    const [x, y] = transformOf(swipeStyle) ?? [];
    return { x: x?.translateX, y: y?.translateY };
  };
  return { ...handlers, offset };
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

describe('toast swipes', () => {
  const { render, cleanup } = createToasterHarness();

  beforeEach(() => {
    resetToastStore();
    jest.clearAllTimers();
  });
  afterEach(cleanup);

  it('resumes auto-dismiss after a left swipe returns near its starting point', () => {
    render(<Toaster swipeToDismissDirection="left" />);
    act(() => {
      toast('Hello world', { duration: 2000 });
    });

    const exits = swipe([
      { translationX: -40, translationY: 0 },
      { translationX: -5, translationY: 0 },
    ]);

    expect(exits).toEqual([]);
    expect(titlesIn()).toEqual(['Hello world']);
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(titlesIn()).toEqual([]);
  });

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

  it('starts a new swipe from rest while the toast still springs back, as Sonner web does', () => {
    render(<Toaster swipeDirections={['top', 'right', 'bottom', 'left']} />);
    act(() => {
      toast('a');
    });
    const toastSwipe = captureSwipe();

    // A short swipe springs back; its return is still on the way at 30 pt
    (withTiming as unknown as jest.Mock).mockReturnValueOnce(30);
    act(() => {
      toastSwipe.onBegin();
      toastSwipe.onChange({ translationX: 30, translationY: 2 });
      toastSwipe.onFinalize();
    });
    expect(toastSwipe.offset()).toEqual({ x: 30, y: 0 });

    act(() => {
      toastSwipe.onBegin();
      toastSwipe.onChange({ translationX: 2, translationY: 10 });
    });

    expect(toastSwipe.offset()).toEqual({ x: 0, y: 10 });
  });

  it('lets a toast that slides out finish when it is touched again', () => {
    render(<Toaster swipeDirections={['top', 'right', 'bottom', 'left']} />);
    act(() => {
      toast('a');
    });
    const toastSwipe = captureSwipe();
    const withTimingMock = withTiming as unknown as jest.Mock;
    withTimingMock.mockClear();
    act(() => {
      toastSwipe.onBegin();
      toastSwipe.onChange({ translationX: 150, translationY: 0 });
      toastSwipe.onFinalize();
    });
    const onExited = withTimingMock.mock.calls.find(
      (call) => typeof call[2] === 'function'
    )?.[2] as (isDone: boolean) => void;

    // Touched again while it slides out
    act(() => {
      toastSwipe.onBegin();
      toastSwipe.onChange({ translationX: 0, translationY: -40 });
      toastSwipe.onFinalize();
    });

    expect(toastSwipe.offset()).toEqual({ x: 375, y: 0 });
    act(() => {
      onExited(true);
    });
    expect(titlesIn()).toEqual([]);
  });
});
