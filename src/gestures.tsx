import * as React from 'react';
import { Platform, useWindowDimensions, type ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  LinearTransition,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useToastContext } from './context';
import { easeInOutCircFn } from './easings';
import { webDeps } from './reanimated-deps';
import {
  elasticResistance,
  getSwipeAxis,
  getSwipeOffset,
  shouldDismissSwipe,
  type SwipeAxis,
} from './swipe-utils';
import type { ToastPosition, ToastProps } from './types';


type ToastSwipeHandlerProps = Pick<
  ToastProps,
  'important'
> & {
  onRemove: () => void;
  style?: ViewStyle | (ViewStyle | undefined)[];
  onBegin: () => void;
  onFinalize: () => void;
  enabled?: boolean;
  unstyled?: boolean;
  position?: ToastPosition;
  onPress: (args: { x: number; y: number }) => void;
};

export const ToastSwipeHandler: React.FC<
  React.PropsWithChildren<ToastSwipeHandlerProps>
> = ({
  children,
  onRemove,
  style,
  onBegin,
  onFinalize,
  enabled,
  unstyled,
  important,
  position: positionProps,
  onPress,
}) => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const translate = useSharedValue(0);
  // swipeDirections: the toast moves along one axis, picked by the first
  // movement, in both directions
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const swipeAxis = useSharedValue<SwipeAxis | null>(null);
  // Set while a dismissing swipe slides the toast out: a touch then must not
  // stop that animation, or the toast would never be removed
  const isSwipingOut = useSharedValue(false);
  const {
    swipeToDismissDirection: direction,
    swipeDirections,
    position: positionCtx,
  } = useToastContext();
  const position = positionProps || positionCtx;

  const pan = Gesture.Pan()
    .onBegin(() => {
      'worklet';

      if (!enabled) {
        return;
      }
      if (swipeDirections) {
        if (isSwipingOut.value) {
          return;
        }
        // As in Sonner web, a new touch puts the toast back at rest, also
        // while it still springs back from the last swipe (setting a value
        // stops a running animation), so the swipe moves only along its axis
        translateX.value = 0;
        translateY.value = 0;
        swipeAxis.value = null;
      }
      runOnJS(onBegin)();
    })
    .onChange((event) => {
      'worklet';

      if (!enabled) {
        return;
      }

      if (swipeDirections) {
        if (isSwipingOut.value) {
          return;
        }
        if (swipeAxis.value === null) {
          swipeAxis.value = getSwipeAxis(
            event.translationX,
            event.translationY
          );
        }
        if (swipeAxis.value === 'x') {
          translateX.value = getSwipeOffset(
            'x',
            event.translationX,
            swipeDirections
          );
        } else if (swipeAxis.value === 'y') {
          translateY.value = getSwipeOffset(
            'y',
            event.translationY,
            swipeDirections
          );
        }
        return;
      }

      if (direction === 'left' && event.translationX < 0) {
        translate.value = event.translationX;
      } else if (direction === 'up') {
        const isBottomPosition = position === 'bottom-center';
        const rawTranslation = event.translationY * (isBottomPosition ? -1 : 1);

        // Define correct and wrong directions based on position
        const isCorrectDirection = rawTranslation < 0; // negative means correct dismissal direction
        const isWrongDirection = rawTranslation > 0; // positive means wrong direction

        if (isCorrectDirection) {
          // Allow full movement in correct direction
          translate.value = rawTranslation;
        } else if (isWrongDirection) {
          translate.value = elasticResistance(rawTranslation);
        }
      }
    })
    .onFinalize(() => {
      'worklet';

      if (!enabled) {
        return;
      }

      if (swipeDirections) {
        if (isSwipingOut.value) {
          return;
        }
        const axis = swipeAxis.value;
        swipeAxis.value = null;
        const offset = axis === 'x' ? translateX.value : translateY.value;
        if (
          axis !== null &&
          shouldDismissSwipe(axis, offset, swipeDirections, windowWidth)
        ) {
          const exitTo =
            Math.sign(offset) * (axis === 'x' ? windowWidth : windowHeight);
          isSwipingOut.value = true;
          const onExited = (isDone?: boolean) => {
            'worklet';
            if (isDone) {
              runOnJS(onRemove)();
            } else {
              isSwipingOut.value = false;
            }
          };
          if (axis === 'x') {
            translateX.value = withTiming(
              exitTo,
              { easing: Easing.inOut(Easing.ease) },
              onExited
            );
          } else {
            translateY.value = withTiming(
              exitTo,
              { easing: Easing.inOut(Easing.ease) },
              onExited
            );
          }
        } else {
          translateX.value = withTiming(0, { easing: Easing.elastic(0.8) });
          translateY.value = withTiming(0, { easing: Easing.elastic(0.8) });
        }
        runOnJS(onFinalize)();
        return;
      }

      if (direction === 'left') {
        const threshold = -windowWidth * 0.25;
        const shouldDismiss = translate.value < threshold;

        if (Math.abs(translate.value) < 16) {
          translate.value = withTiming(0, {
            easing: Easing.elastic(0.8),
          });
          return;
        }

        if (shouldDismiss) {
          translate.value = withTiming(
            -windowWidth,
            {
              easing: Easing.inOut(Easing.ease),
            },
            (isDone) => {
              if (isDone) {
                runOnJS(onRemove)();
              }
            }
          );
        } else {
          translate.value = withTiming(0, {
            easing: Easing.elastic(0.8),
          });
        }
      } else if (direction === 'up') {
        const threshold = -16;
        const shouldDismiss = translate.value < threshold;
        const isWrongDirection = translate.value > 0;

        // If dragged in wrong direction, always spring back
        if (isWrongDirection) {
          translate.value = withTiming(0, {
            easing: Easing.elastic(0.8),
            duration: 400,
          });
        } else if (Math.abs(translate.value) < 16) {
          translate.value = withTiming(0, {
            easing: Easing.elastic(0.8),
          });
        } else if (shouldDismiss) {
          translate.value = withTiming(
            -windowWidth,
            {
              easing: Easing.inOut(Easing.ease),
            },
            (isDone) => {
              if (isDone) {
                runOnJS(onRemove)();
              }
            }
          );
        } else {
          translate.value = withTiming(0, {
            easing: Easing.elastic(0.8),
          });
        }
      }

      runOnJS(onFinalize)();
    });

  const tap = Gesture.Tap().onEnd((event) => {
    'worklet';
    if (onPress) {
      runOnJS(onPress)({ x: event.x, y: event.y });
    }
  });

  const isAndroid = Platform.OS === 'android';
  const animatedStyle = useAnimatedStyle(() => {
    if (swipeDirections) {
      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value },
        ],
        // Fades as `left` does sideways and as `up` does up or down
        opacity: isAndroid
          ? 1
          : Math.max(
              0,
              Math.min(
                interpolate(
                  Math.abs(translateX.value),
                  [0, windowWidth],
                  [1, 0]
                ),
                interpolate(Math.abs(translateY.value), [0, 60], [1, 0])
              )
            ),
      };
    }

    const aStyle: ViewStyle = {
      transform: [
        direction === 'left'
          ? { translateX: translate.value }
          : {
              translateY:
                translate.value * (position === 'bottom-center' ? -1 : 1),
            },
      ],
    };

    if (isAndroid) {
      aStyle.opacity = 1;
    } else {
      aStyle.opacity = interpolate(
        translate.value,
        [0, direction === 'left' ? -windowWidth : -60],
        [1, 0]
      );
    }

    return aStyle;
  }, webDeps([
    direction,
    swipeDirections,
    translate,
    translateX,
    translateY,
    windowWidth,
  ]));

  return (
    <GestureDetector gesture={Gesture.Race(tap, pan)}>
      <Animated.View
        style={[
          animatedStyle,
          unstyled
            ? undefined
            : {
                justifyContent: 'center',
              },
          {
            width: '100%',
            // Full width, so pass touches beside the toast through to the app.
            // Gestures still fire: the handler records its child's touches.
            pointerEvents: 'box-none',
          },
          Platform.OS === 'android'
            ? {
                opacity: 1,
              }
            : {},
          style,
        ]}
        layout={LinearTransition.easing(easeInOutCircFn)}
        aria-live={important ? 'assertive' : 'polite'} // https://reactnative.dev/docs/accessibility#aria-live-android
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
};
