import {
  elasticResistance,
  getSwipeAxis,
  getSwipeDirection,
  getSwipeOffset,
  shouldDismissSwipe,
} from '../swipe-utils';
import type { SwipeDirection } from '../types';

const ALL: SwipeDirection[] = ['top', 'right', 'bottom', 'left'];
const WINDOW_WIDTH = 375;

describe('swipe-utils', () => {
  describe('getSwipeAxis', () => {
    it('waits until the finger has moved a few points', () => {
      expect(getSwipeAxis(0, 0)).toBeNull();
      expect(getSwipeAxis(3, -3)).toBeNull();
    });

    it('picks the axis of the larger movement', () => {
      expect(getSwipeAxis(6, 2)).toBe('x');
      expect(getSwipeAxis(-6, 2)).toBe('x');
      expect(getSwipeAxis(2, 6)).toBe('y');
      expect(getSwipeAxis(2, -6)).toBe('y');
    });
  });

  describe('getSwipeDirection', () => {
    it('names the direction of a movement on each axis', () => {
      expect(getSwipeDirection('x', -10)).toBe('left');
      expect(getSwipeDirection('x', 10)).toBe('right');
      expect(getSwipeDirection('y', -10)).toBe('top');
      expect(getSwipeDirection('y', 10)).toBe('bottom');
    });
  });

  describe('getSwipeOffset', () => {
    it('follows the finger in a listed direction', () => {
      expect(getSwipeOffset('x', 120, ['right'])).toBe(120);
      expect(getSwipeOffset('y', -30, ['top'])).toBe(-30);
    });

    it('holds back a movement in a direction that is not listed', () => {
      expect(getSwipeOffset('x', -120, ['right'])).toBeCloseTo(
        -elasticResistance(120)
      );
      expect(getSwipeOffset('y', 50, ['top'])).toBeCloseTo(10);
    });
  });

  describe('shouldDismissSwipe', () => {
    it('dismisses past a quarter of the window width sideways', () => {
      expect(shouldDismissSwipe('x', 100, ALL, WINDOW_WIDTH)).toBe(true);
      expect(shouldDismissSwipe('x', -100, ALL, WINDOW_WIDTH)).toBe(true);
      expect(shouldDismissSwipe('x', 90, ALL, WINDOW_WIDTH)).toBe(false);
    });

    it('dismisses past 16 points up or down', () => {
      expect(shouldDismissSwipe('y', -20, ALL, WINDOW_WIDTH)).toBe(true);
      expect(shouldDismissSwipe('y', 20, ALL, WINDOW_WIDTH)).toBe(true);
      expect(shouldDismissSwipe('y', 12, ALL, WINDOW_WIDTH)).toBe(false);
    });

    it('never dismisses in a direction that is not listed', () => {
      expect(shouldDismissSwipe('x', -200, ['right'], WINDOW_WIDTH)).toBe(
        false
      );
      expect(shouldDismissSwipe('y', 40, ['top'], WINDOW_WIDTH)).toBe(false);
      expect(shouldDismissSwipe('y', -40, [], WINDOW_WIDTH)).toBe(false);
    });
  });
});
