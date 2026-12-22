import { act, type ReactElement } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import TestRenderer from 'react-test-renderer';
import { Positioner } from '../positioner';
import { Toaster } from '../toaster';
import { toast } from '../toast-fns';
import { ToastIcon } from '../toast-icon';
import type { ToastPosition } from '../types';
import { cleanupToasterRenderers, resetToastStore } from './test-utils';

const textOf = (instance: TestRenderer.ReactTestRenderer): string => {
  return JSON.stringify(instance.toJSON());
};

describe('Toaster (render)', () => {
  const renderers: TestRenderer.ReactTestRenderer[] = [];
  const renderToaster = (element: ReactElement) => {
    let renderer!: TestRenderer.ReactTestRenderer;
    act(() => {
      renderer = TestRenderer.create(element);
    });
    renderers.push(renderer);
    return renderer;
  };

  beforeEach(() => {
    resetToastStore();
    jest.clearAllTimers();
  });
  afterEach(() => {
    cleanupToasterRenderers(renderers);
  });

  it('renders nothing notable when there are no toasts', () => {
    const renderer = renderToaster(<Toaster />);
    expect(textOf(renderer)).not.toContain('Hello world');
  });

  it('renders a toast title after toast() is called', () => {
    const renderer = renderToaster(<Toaster />);
    act(() => {
      toast('Hello world');
    });
    expect(textOf(renderer)).toContain('Hello world');
  });

  it('renders the description when provided', () => {
    const renderer = renderToaster(<Toaster />);
    act(() => {
      toast('Title here', { description: 'Some description' });
    });
    const json = textOf(renderer);
    expect(json).toContain('Title here');
    expect(json).toContain('Some description');
  });

  it.each([
    { icon: '🎉', action: 'Undo', cancel: 0 },
    { icon: 0, action: 0, cancel: 'Cancel' },
  ])(
    'renders primitive slots in Text with the configured font scaling (%j)',
    (slots) => {
      const renderer = renderToaster(
        <Toaster allowFontScaling={false} maxFontSizeMultiplier={1.5} />
      );
      act(() => {
        toast('Saved', slots);
      });

      const texts = renderer.root.findAllByType(Text);
      expect(texts.map((node) => node.props.children)).toEqual([
        slots.icon,
        'Saved',
        slots.action,
        slots.cancel,
      ]);
      for (const node of texts) {
        expect(node.props.allowFontScaling).toBe(false);
        expect(node.props.maxFontSizeMultiplier).toBe(1.5);
      }
    }
  );

  it('wraps global variant and loading icon text, including zero', () => {
    const renderer = renderToaster(
      <Toaster icons={{ success: '✓', loading: 0 }} />
    );
    act(() => {
      toast.success('Saved');
      toast.loading('Saving');
    });

    const texts = renderer.root.findAllByType(Text);
    expect(texts.map((node) => node.props.children)).toEqual(
      expect.arrayContaining(['✓', 0])
    );
  });

  it('keeps custom elements outside Text and respects hidden global icons', () => {
    const renderer = renderToaster(
      <Toaster icons={{ success: null, loading: null }} />
    );
    act(() => {
      toast.success('Saved', { action: <View testID="custom-action" /> });
      toast.loading('Saving');
    });

    const custom = renderer.root.findByProps({ testID: 'custom-action' });
    expect(custom.parent?.type).toBe(View);
    expect(renderer.root.findAllByType(ToastIcon)).toHaveLength(0);
    expect(renderer.root.findAllByType(ActivityIndicator)).toHaveLength(0);
  });

  it('keeps action and cancel callbacks and dismisses on cancel', () => {
    const renderer = renderToaster(<Toaster />);
    const onAction = jest.fn();
    const onCancel = jest.fn();
    const onDismiss = jest.fn();
    act(() => {
      toast('Saved', {
        action: { label: 'Undo', onClick: onAction },
        cancel: { label: 'Cancel', onClick: onCancel },
        onDismiss,
      });
    });

    const press = (label: string) => {
      const button = renderer.root.find(
        (node) =>
          node.type === Pressable &&
          node.findByType(Text).props.children === label
      );
      act(() => {
        button.props.onPress();
      });
    };
    press('Undo');
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onDismiss).not.toHaveBeenCalled();
    press('Cancel');
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  describe('position bucketing', () => {
    const findPositioner = (
      renderer: TestRenderer.ReactTestRenderer,
      position: ToastPosition
    ) => {
      const match = renderer.root
        .findAllByType(Positioner)
        .find((positioner) => positioner.props.position === position);
      if (!match) {
        throw new Error(`No Positioner rendered for position ${position}`);
      }
      return match;
    };

    const positionerContains = (
      positioner: TestRenderer.ReactTestInstance,
      title: string
    ): boolean => {
      return (
        positioner.findAll((node) => node.props?.children === title).length > 0
      );
    };

    it('keeps position-less toasts in the Toaster default container when another toast uses an explicit position', () => {
      const renderer = renderToaster(<Toaster position="bottom-center" />);
      act(() => {
        toast('plain');
        toast('pinned', { position: 'top-center' });
      });

      expect(
        positionerContains(findPositioner(renderer, 'bottom-center'), 'plain')
      ).toBe(true);
      expect(
        positionerContains(findPositioner(renderer, 'top-center'), 'pinned')
      ).toBe(true);
      expect(
        positionerContains(findPositioner(renderer, 'top-center'), 'plain')
      ).toBe(false);
    });

    it('keeps position-less toasts in a center default container alongside an explicit bottom-center toast', () => {
      const renderer = renderToaster(<Toaster position="center" />);
      act(() => {
        toast('floaty');
        toast('grounded', { position: 'bottom-center' });
      });

      expect(
        positionerContains(findPositioner(renderer, 'center'), 'floaty')
      ).toBe(true);
      expect(
        positionerContains(
          findPositioner(renderer, 'bottom-center'),
          'grounded'
        )
      ).toBe(true);
      expect(
        positionerContains(findPositioner(renderer, 'bottom-center'), 'floaty')
      ).toBe(false);
    });

    it('orders a top-center container newest-first even when the Toaster default is bottom-center', () => {
      const renderer = renderToaster(<Toaster position="bottom-center" />);
      act(() => {
        toast('a', { position: 'top-center' });
        toast('b', { position: 'top-center' });
      });

      const topPositioner = findPositioner(renderer, 'top-center');
      const titlesInRenderOrder = topPositioner
        .findAll(
          (node) => node.props?.children === 'a' || node.props?.children === 'b'
        )
        .map((node) => node.props.children);
      // top-center renders newest first (same as a top-center default Toaster)
      expect(titlesInRenderOrder).toEqual(['b', 'a']);
    });
  });

  it('removes the toast after dismiss', () => {
    const renderer = renderToaster(<Toaster />);
    let id: string | number = '';
    act(() => {
      id = toast('Dismiss me');
    });
    expect(textOf(renderer)).toContain('Dismiss me');
    act(() => {
      toast.dismiss(id);
    });
    act(() => {
      jest.runOnlyPendingTimers();
    });
    expect(textOf(renderer)).not.toContain('Dismiss me');
  });
});
