import type { SwipeDirection } from './types';

// The math of a swipe in several directions (`swipeDirections`), kept pure so
// it can be unit-tested; gestures.tsx runs it on the UI thread.

export type SwipeAxis = 'x' | 'y';

/**
 * How far the finger moves before the swipe picks its axis. The first pan
 * event can come without any movement, which would otherwise always pick `y`.
 */
export const SWIPE_AXIS_LOCK_DISTANCE = 4;

/**
 * How far an up or down swipe has to go to dismiss, as with
 * `swipeToDismissDirection="up"`. Sideways it is a quarter of the window width,
 * as with `"left"`.
 */
export const VERTICAL_DISMISS_DISTANCE = 16;

export const getSwipeAxis = (
  translationX: number,
  translationY: number
): SwipeAxis | null => {
  'worklet';
  const absX = Math.abs(translationX);
  const absY = Math.abs(translationY);
  if (absX < SWIPE_AXIS_LOCK_DISTANCE && absY < SWIPE_AXIS_LOCK_DISTANCE) {
    return null;
  }
  return absX > absY ? 'x' : 'y';
};

export const getSwipeDirection = (
  axis: SwipeAxis,
  translation: number
): SwipeDirection => {
  'worklet';
  if (axis === 'x') {
    return translation < 0 ? 'left' : 'right';
  }
  return translation < 0 ? 'top' : 'bottom';
};

// Keep this above getSwipeOffset. The Worklets plugin captures the helper
// when it creates getSwipeOffset, before later worklets are initialized.
export function elasticResistance(distance: number) {
  'worklet';
  // Base resistance factor
  const baseResistance = 0.4;
  // Progressive dampening - the further you drag, the more resistance
  const progressiveFactor = 1 / (1 + distance * 0.02);
  return distance * baseResistance * progressiveFactor;
}

/**
 * Where the toast is while the finger moves: with the finger in a listed
 * direction, held back by elastic resistance in any other.
 */
export const getSwipeOffset = (
  axis: SwipeAxis,
  translation: number,
  directions: readonly SwipeDirection[]
): number => {
  'worklet';
  if (directions.includes(getSwipeDirection(axis, translation))) {
    return translation;
  }
  return Math.sign(translation) * elasticResistance(Math.abs(translation));
};

export const shouldDismissSwipe = (
  axis: SwipeAxis,
  offset: number,
  directions: readonly SwipeDirection[],
  windowWidth: number
): boolean => {
  'worklet';
  if (offset === 0 || !directions.includes(getSwipeDirection(axis, offset))) {
    return false;
  }
  const threshold =
    axis === 'x' ? windowWidth * 0.25 : VERTICAL_DISMISS_DISTANCE;
  return Math.abs(offset) > threshold;
};
