import { useDerivedValue, withTiming } from 'react-native-reanimated';
import { STACKING_ANIMATION_DURATION } from './animations';
import { easeOutQuartFn } from './easings';
import { calculateToastPosition } from './position-utils';
import { webDeps } from './reanimated-deps';
import type { ToastPosition } from './types';

export const useToastPosition = ({
  id,
  index,
  numberOfToasts,
  enableStacking,
  position,
  allToastHeights,
  gap,
  orderedToastIds,
  isExpanded,
  stackGap,
  toastHeightsVersion,
}: {
  id: string | number;
  index: number;
  numberOfToasts: number;
  enableStacking: boolean;
  position: ToastPosition;
  allToastHeights: Record<string, number>;
  gap: number;
  orderedToastIds: Array<string | number>;
  isExpanded: boolean;
  stackGap: number;
  toastHeightsVersion: number;
}) => {
  const yPosition = useDerivedValue(() => {
    'worklet';

    const calculatedPosition = calculateToastPosition({
      index,
      numberOfToasts,
      enableStacking,
      position,
      allToastHeights,
      gap,
      orderedToastIds,
      isExpanded,
      stackGap,
    });

    return withTiming(calculatedPosition, {
      duration: STACKING_ANIMATION_DURATION,
      easing: easeOutQuartFn,
    });
  }, webDeps([
    id,
    index,
    numberOfToasts,
    enableStacking,
    position,
    toastHeightsVersion,
    gap,
    orderedToastIds,
    isExpanded,
    stackGap,
  ]));

  return yPosition;
};
