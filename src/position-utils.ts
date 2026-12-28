import { ESTIMATED_TOAST_HEIGHT } from './constants';
import { toastKey } from './toast-key';
import type { ToastPosition, ToastProps } from './types';

// toasts are already in rendering order (reversed by orderToastsFromPosition for top-center)
export const getOrderedToastIds = (
  toasts: ToastProps[]
): Array<string | number> => toasts.map((t) => t.id);

export const calculateToastPosition = ({
  index,
  numberOfToasts,
  enableStacking,
  position,
  allToastHeights,
  gap,
  orderedToastIds,
  isExpanded,
  stackGap,
}: {
  index: number;
  numberOfToasts: number;
  enableStacking: boolean;
  position: ToastPosition;
  allToastHeights: Record<string, number>;
  gap: number;
  orderedToastIds: Array<string | number>;
  isExpanded: boolean;
  stackGap: number;
}): number => {
  'worklet';
  const effectiveEnableStacking = enableStacking && !isExpanded;

  const heightOf = (id: string | number) => {
    'worklet';
    return allToastHeights[toastKey(id)] || ESTIMATED_TOAST_HEIGHT;
  };

  // Center anchors at top:50% of the screen (top edge of toast = center line),
  // while the offsets below are measured between bottom edges. Shift by
  // frontHeight/2 - currentHeight so the front toast is visually centered on
  // the line and the others keep their distance from it whatever their height.
  const centerShift =
    position === 'center'
      ? heightOf(orderedToastIds[numberOfToasts - 1]!) / 2 -
        heightOf(orderedToastIds[index]!)
      : 0;

  if (effectiveEnableStacking) {
    const currentId = orderedToastIds[index];
    const currentHeight = heightOf(currentId!);

    if (position === 'top-center') {
      const frontId = orderedToastIds[0];
      const frontHeight = heightOf(frontId!);
      return frontHeight + index * stackGap - currentHeight;
    }
    // bottom-center and center
    const frontId = orderedToastIds[numberOfToasts - 1];
    const frontHeight = heightOf(frontId!);
    const distFromFront = numberOfToasts - 1 - index;
    return (
      centerShift - (frontHeight + distFromFront * stackGap - currentHeight)
    );
  }

  const effectiveGap = isExpanded ? stackGap : gap;

  if (position === 'top-center') {
    let totalOffset = 0;
    for (let i = 0; i < index; i++) {
      const toastId = orderedToastIds[i];
      if (toastId === undefined) {
        continue;
      }
      const height = heightOf(toastId);
      totalOffset += height + effectiveGap;
    }
    return totalOffset;
  }

  // bottom-center and center
  let totalOffset = 0;
  for (let i = numberOfToasts - 1; i > index; i--) {
    const toastId = orderedToastIds[i];
    if (toastId === undefined) {
      continue;
    }
    const height = heightOf(toastId);
    totalOffset += height + effectiveGap;
  }
  return centerShift - totalOffset;
};
