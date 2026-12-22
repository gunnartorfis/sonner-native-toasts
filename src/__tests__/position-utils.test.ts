import { getOrderedToastIds, calculateToastPosition } from '../position-utils';
import { toastKey } from '../toast-key';
import type { ToastProps, ToastPosition } from '../types';

describe('position-utils', () => {
  describe('getOrderedToastIds', () => {
    const mockToasts: ToastProps[] = [
      { id: 'toast-1', title: 'Toast 1', variant: 'info', index: 0, numberOfToasts: 3, orderedToastIds: ['toast-1', 'toast-2', 'toast-3'] },
      { id: 'toast-2', title: 'Toast 2', variant: 'info', index: 1, numberOfToasts: 3, orderedToastIds: ['toast-1', 'toast-2', 'toast-3'] },
      { id: 'toast-3', title: 'Toast 3', variant: 'info', index: 2, numberOfToasts: 3, orderedToastIds: ['toast-1', 'toast-2', 'toast-3'] },
    ];

    it('should return the ids in rendering order', () => {
      expect(getOrderedToastIds(mockToasts)).toEqual([
        'toast-1',
        'toast-2',
        'toast-3',
      ]);
    });
  });

  describe('calculateToastPosition', () => {
    const baseParams = {
      numberOfToasts: 3,
      allToastHeights: {
        [toastKey('toast-1')]: 60,
        [toastKey('toast-2')]: 70,
        [toastKey('toast-3')]: 80,
      },
      gap: 14,
      orderedToastIds: ['toast-1', 'toast-2', 'toast-3'],
      isExpanded: false,
      stackGap: 8,
    };

    describe('bottom-center position', () => {
      const position: ToastPosition = 'bottom-center';

      it('should calculate correct position for stacking mode - newest toast', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 2,
          enableStacking: true,
          position,
        });

        // Bottom stacking for index 2 (front toast):
        // frontId = orderedToastIds[2] = 'toast-3', frontHeight = 80
        // distFromFront = 3-1-2 = 0
        // result = -(80 + 0*8 - 80) = 0
        expect(Math.abs(result)).toBe(0);
      });

      it('should calculate correct position for stacking mode - older toast', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 0,
          enableStacking: true,
          position,
        });

        // Bottom stacking for index 0:
        // frontId = orderedToastIds[2] = 'toast-3', frontHeight = 80
        // currentId = 'toast-1', currentHeight = 60
        // distFromFront = 3-1-0 = 2
        // result = -(80 + 2*8 - 60) = -(80+16-60) = -36
        expect(result).toBe(-36);
      });

      it('should calculate correct position for non-stacking mode', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 1,
          enableStacking: false,
          position,
        });

        // Bottom non-stacking: sum heights above index 1 (i.e. index 2)
        // Height of toast-3 = 80, gap = 14
        const expectedOffset = -(80 + 14);
        expect(result).toBe(expectedOffset);
      });

      it('should handle expanded state with stackGap spacing', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 1,
          enableStacking: false,
          position,
          isExpanded: true,
          stackGap: 8,
        });

        // When expanded, effectiveEnableStacking = false, effectiveGap = stackGap = 8
        // Height of toast-3 = 80, stackGap = 8
        const expectedOffset = -(80 + 8);
        expect(result).toBe(expectedOffset);
      });
    });

    describe('top-center position', () => {
      const position: ToastPosition = 'top-center';

      it('should calculate correct position for stacking mode - newest toast', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 0,
          enableStacking: true,
          position,
        });

        // Top stacking for index 0 (front toast):
        // frontId = orderedToastIds[0] = 'toast-1', frontHeight = 60
        // currentHeight = 60
        // result = 60 + 0*8 - 60 = 0
        expect(result).toBe(0);
      });

      it('should calculate correct position for stacking mode - older toast', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 2,
          enableStacking: true,
          position,
        });

        // Top stacking for index 2:
        // frontId = orderedToastIds[0] = 'toast-1', frontHeight = 60
        // currentId = 'toast-3', currentHeight = 80
        // result = 60 + 2*8 - 80 = 60+16-80 = -4
        expect(result).toBe(-4);
      });

      it('should calculate correct position for non-stacking mode', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 2,
          enableStacking: false,
          position,
        });

        // Top non-stacking: sum heights for toast-1 and toast-2
        // Heights: toast-1 (60) + gap (14) + toast-2 (70) + gap (14)
        const expectedOffset = 60 + 14 + 70 + 14;
        expect(result).toBe(expectedOffset);
      });
    });

    describe('center position', () => {
      const position: ToastPosition = 'center';
      // Center anchors at top:50% with -frontHeight/2 shift so the front toast
      // is visually centered on the screen midline. Front = toast-3 (height 80).
      const centerShift = -40;

      it('should center the front toast on the screen midline', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 2,
          enableStacking: true,
          position,
        });

        // Front toast (index 2): bottom-center calc = 0, plus centerShift = -40
        expect(result).toBe(centerShift);
      });

      it('should offset stacked toasts behind the front by stackGap', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 0,
          enableStacking: true,
          position,
        });

        // Two toasts behind the front: 2 * stackGap (8) above its top edge
        expect(result).toBe(centerShift + -(2 * 8));
      });

      it('should place a non-stacked toast its own height plus the gap above the next', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 1,
          enableStacking: false,
          position,
        });

        // toast-2 height (70) + gap (14) above the top edge of the front toast
        expect(result).toBe(centerShift + -(70 + 14));
      });

      it('should use stackGap in expanded mode like bottom-center', () => {
        const result = calculateToastPosition({
          ...baseParams,
          index: 1,
          enableStacking: false,
          position,
          isExpanded: true,
          stackGap: 8,
        });

        expect(result).toBe(centerShift + -(70 + 8));
      });
    });

    describe('center position with different heights', () => {
      // Center toasts hang from the screen midline by their top edge, so a toast
      // covers the range from its offset to its offset plus its height.
      const edgesOf = (heights: number[], enableStacking: boolean) => {
        const ids = heights.map((_, index) => `toast-${index}`);
        return heights.map((height, index) => {
          const top = calculateToastPosition({
            index,
            numberOfToasts: heights.length,
            enableStacking,
            position: 'center',
            allToastHeights: Object.fromEntries(
              ids.map((id, i) => [toastKey(id), heights[i]!])
            ),
            gap: 10,
            orderedToastIds: ids,
            isExpanded: false,
            stackGap: 8,
          });
          return { top, bottom: top + height };
        });
      };

      it.each([
        { name: 'oldest toast is the tallest', heights: [100, 60, 40] },
        { name: 'newest toast is the tallest', heights: [40, 60, 100] },
      ])('keeps the gap between toasts when the $name', ({ heights }) => {
        const [oldest, middle, newest] = edgesOf(heights, false);

        expect(newest!.top).toBe(-heights[2]! / 2);
        expect(newest!.top - middle!.bottom).toBe(10);
        expect(middle!.top - oldest!.bottom).toBe(10);
      });

      it('lets each stacked toast peek out above the one in front', () => {
        const [oldest, middle, newest] = edgesOf([100, 60, 40], true);

        expect(newest!.top).toBe(-20);
        expect(newest!.top - middle!.top).toBe(8);
        expect(middle!.top - oldest!.top).toBe(8);
      });
    });

    it('should use estimated height when actual height is not available', () => {
      const result = calculateToastPosition({
        ...baseParams,
        index: 1,
        enableStacking: false,
        position: 'top-center',
        allToastHeights: {},
        orderedToastIds: ['toast-1'],
      });

      // Should use ESTIMATED_TOAST_HEIGHT (70) from the implementation
      const expectedOffset = 70 + 14;
      expect(result).toBe(expectedOffset);
    });

    it('should disable stacking when expanded', () => {
      const stackingResult = calculateToastPosition({
        ...baseParams,
        index: 1,
        enableStacking: true,
        position: 'bottom-center',
        isExpanded: false,
        stackGap: 8,
      });

      const expandedResult = calculateToastPosition({
        ...baseParams,
        index: 1,
        enableStacking: true,
        position: 'bottom-center',
        isExpanded: true,
        stackGap: 8,
      });

      // Results should be different when expanded (stacking disabled)
      expect(stackingResult).not.toBe(expandedResult);
    });
  });
});
