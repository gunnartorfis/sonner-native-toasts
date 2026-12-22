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
  onFinalize: (event: PanEvent, success: boolean) => void;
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
      const [first] = transformOf(fn) ?? [];
      return first?.translateX !== undefined || first?.translateY !== undefined;
    });
  if (!swipeStyle) {
    throw new Error('No swipe handler rendered');
  }
  const offset = () => {
    const [x, y] = transformOf(swipeStyle) ?? [];
    return { x: x?.translateX ?? 0, y: y?.translateY ?? x?.translateY ?? 0 };
  };
  return { ...handlers, offset };
};

/** Swipes along the path of translations, then finishes any exit animation */
const swipe = (path: [PanEvent, ...PanEvent[]], success = true) => {
  const { onBegin, onChange, onFinalize } = latestPanHandlers();
  const withTimingMock = withTiming as unknown as jest.Mock;
  withTimingMock.mockClear();
  act(() => {
    onBegin();
    for (const event of path) {
      onChange(event);
    }
    onFinalize(path[path.length - 1]!, success);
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

  const horizontal = (translationX: number) => ({
    translationX,
    translationY: 0,
  });
  const vertical = (translationY: number) => ({
    translationX: 0,
    translationY,
  });

  it.each([
    ['left', 'top-center', horizontal(-150), horizontal(-5)],
    ['left', 'top-center', horizontal(-150), horizontal(0)],
    ['left', 'top-center', horizontal(-150), horizontal(20)],
    ['up', 'top-center', vertical(-40), vertical(0)],
    ['up', 'bottom-center', vertical(40), vertical(0)],
  ] as const)(
    'resumes auto-dismiss after swiping %s at %s from %j back to %j',
    (direction, position, start, end) => {
      render(
        <Toaster swipeToDismissDirection={direction} position={position} />
      );
      act(() => {
        toast('a', { duration: 2000 });
      });

      expect(swipe([start, end])).toEqual([]);
      expect(titlesIn()).toEqual(['a']);
      act(() => {
        jest.advanceTimersByTime(3000);
      });
      expect(titlesIn()).toEqual([]);
    }
  );

  const dismissingSwipes = [
    [
      'left',
      <Toaster swipeToDismissDirection="left" />,
      horizontal(-150),
      { x: -375, y: 0 },
    ],
    [
      'up',
      <Toaster swipeToDismissDirection="up" position="top-center" />,
      vertical(-40),
      { x: 0, y: -375 },
    ],
    [
      'right',
      <Toaster swipeDirections={['right']} />,
      horizontal(150),
      { x: 375, y: 0 },
    ],
  ] as const;

  it.each(dismissingSwipes)(
    'returns a cancelled %s swipe to rest and resumes auto-dismiss',
    (_, toaster, movement) => {
      render(toaster);
      act(() => {
        toast('a', { duration: 2000 });
      });

      const toastSwipe = captureSwipe();
      expect(swipe([movement], false)).toEqual([]);
      expect(toastSwipe.offset()).toEqual({ x: 0, y: 0 });
      expect(titlesIn()).toEqual(['a']);
      act(() => {
        jest.advanceTimersByTime(3000);
      });
      expect(titlesIn()).toEqual([]);
    }
  );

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
      const movement = { translationX: 30, translationY: 2 };
      toastSwipe.onChange(movement);
      toastSwipe.onFinalize(movement, true);
    });
    expect(toastSwipe.offset()).toEqual({ x: 30, y: 0 });

    act(() => {
      toastSwipe.onBegin();
      toastSwipe.onChange({ translationX: 2, translationY: 10 });
    });

    expect(toastSwipe.offset()).toEqual({ x: 0, y: 10 });
  });

  it.each(dismissingSwipes)(
    'lets a toast swiped %s finish dismissing when touched again',
    (_, toaster, movement, exitTo) => {
      render(toaster);
      act(() => {
        toast('a');
      });
      const toastSwipe = captureSwipe();
      const withTimingMock = withTiming as unknown as jest.Mock;
      withTimingMock.mockClear();
      act(() => {
        toastSwipe.onBegin();
        toastSwipe.onChange(movement);
        toastSwipe.onFinalize(movement, true);
      });
      const onExited = withTimingMock.mock.calls.find(
        (call) => typeof call[2] === 'function'
      )?.[2] as (isDone: boolean) => void;

      // Touched again while it slides out
      act(() => {
        const retouch = { translationX: 0, translationY: -40 };
        toastSwipe.onBegin();
        toastSwipe.onChange(retouch);
        toastSwipe.onFinalize(retouch, false);
      });

      expect(toastSwipe.offset()).toEqual(exitTo);
      expect(withTimingMock).toHaveBeenCalledTimes(1);
      act(() => {
        onExited(true);
      });
      expect(titlesIn()).toEqual([]);
    }
  );
});
