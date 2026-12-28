---
sidebar_position: 4
---

# Multiple toasters

Most apps need exactly one `<Toaster />` at the root. Render more than one when a
part of your UI needs its **own** toast surface — the common case being a toast
inside a natively presented view such as a sheet or modal. See the examples for
[iOS](#toasts-inside-a-native-sheet) and [Android](#android-native-sheets).

Give each extra Toaster an `id`, then address toasts to it with `toasterId`:

```tsx
// Root of the app
<Toaster />

// Inside the sheet
<Toaster id="sheet" fullWindowOverlay={false} />
```

```tsx
toast('Saved');                              // → the root Toaster
toast('Saved', { toasterId: 'sheet' });      // → the "sheet" Toaster
```

## Routing rules

- A Toaster **with** an `id` renders only toasts sent to that `id`.
- A Toaster **without** an `id` renders only toasts sent without a `toasterId`.
- Mount only one Toaster per channel at a time. Two unnamed Toasters both
  render the same `toast()` calls. The last one mounted doesn't take over.

Toast ids stay unique across channels, so the imperative API needs no channel
argument:

```tsx
const id = toast('Uploading…', { toasterId: 'sheet' });
toast.dismiss(id);   // works regardless of which Toaster owns it
toast.wiggle(id);
toast.dismiss();     // no argument: clears every Toaster
```

`toast.promise` stays in the channel it was created in, including its resolved
success or error state:

```tsx
toast.promise(upload(file), {
  loading: 'Uploading…',
  success: () => 'Uploaded',
  error: 'Upload failed',
  toasterId: 'sheet',
});
```

## Shared toast calls in an Android Modal

On Android, a React Native `Modal` opens in a separate window above the root
Toaster. If shared helpers call `toast()` without a `toasterId`, use the
modal's visibility state to mount **one unnamed Toaster** in the active
window. Replace your existing root Toaster with the conditional one below.

```tsx
import { useState } from 'react';
import { Button, Modal } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Toaster, toast } from 'sonner-native';

function notify() {
  toast('Saved');
}

export function App() {
  const [open, setOpen] = useState(false);

  return (
    <GestureHandlerRootView style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Show toast" onPress={notify} />
      <Button title="Open modal" onPress={() => setOpen(true)} />
      {!open && <Toaster position="top-center" />}

      <Modal visible={open} onRequestClose={() => setOpen(false)}>
        <GestureHandlerRootView style={{ flex: 1, justifyContent: 'center' }}>
          <Button title="Show toast" onPress={notify} />
          <Button title="Close modal" onPress={() => setOpen(false)} />
          {open && <Toaster position="top-center" />}
        </GestureHandlerRootView>
      </Modal>
    </GestureHandlerRootView>
  );
}
```

Tap **Show toast**, then open or close the modal before the toast expires.
The toast follows the active window and keeps its original timer. Calls with
an explicit `toasterId` still go to their named Toaster.

If your app stacks modals, use the same state that tracks the topmost modal
to decide where to mount the unnamed Toaster.

## Toasts inside a native sheet

On iOS the root Toaster is wrapped in `FullWindowOverlay`, which lives in the
app's window. A natively presented sheet (for example
[react-native-true-sheet](https://sheet.lodev09.com/)) is presented **above**
that window's content, so the root Toaster can never appear over it — this is why
a second Toaster is needed rather than just a different position.

The in-sheet Toaster must render inline, not in another full-window overlay, so
pass `fullWindowOverlay={false}`:

```tsx
import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { Toaster, toast } from 'sonner-native';

<TrueSheet ref={sheet}>
  <Button
    title="Save"
    onPress={() => toast('Saved', { toasterId: 'sheet' })}
  />
  <Toaster id="sheet" fullWindowOverlay={false} />
</TrueSheet>;
```

`fullWindowOverlay` is iOS-only and defaults to `true`; on other platforms it has
no effect.

:::warning[Swiping toasts inside a native sheet]
An iOS sheet's pull-to-dismiss recognizer owns **vertical** pans across the
whole sheet, and it wins the gesture arbitration against a toast's vertical
swipe — swiping the toast up or down drags the sheet instead. This is UIKit
behavior, not something the library can override. Two ways around it:

- Give the in-sheet Toaster a horizontal swipe, which doesn't compete with the
  sheet's gesture: `swipeToDismissDirection="left"`.
- Or disable the sheet's interactive dismissal (e.g. `dismissible={false}` on
  TrueSheet, or a non-interactive `presentationStyle` on `Modal`), which
  returns vertical pans to the toast.
:::

## Android native sheets

An Android dialog has its own window. A root toast can appear behind its
dimmed backdrop. A `top-center` toast inside the sheet normally starts at the
top of the **sheet**.

If you control a full-screen React Native `Modal`, put a named Toaster inside
the modal as a sibling of the sheet panel. The Toaster then has the full
screen to work with. Keep both inside the modal's `GestureHandlerRootView`.
This needs no extra package.

To show a toast at the top of the **screen** above an Expo UI `BottomSheet`,
mount a named Toaster inside the sheet's `RNHostView`. Keep the root Toaster
in place. The `toasterId` sends the toast to the sheet, and the overlay
positions it in the sheet's window.

Use this example in `SaveSheet.android.tsx` and put **one** of the overlays
below in `SheetOverlay.tsx` alongside it. Install the chosen package in your
app and rebuild your Android development client. Neither package ships in
Expo Go. We tested on Android 16 with Expo SDK 58 and React Native 0.88.1.

```tsx
import { BottomSheet, RNHostView } from '@expo/ui';
import { Button } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Toaster, toast } from 'sonner-native';
import { SheetOverlay } from './SheetOverlay';

type Props = { open: boolean; onDismiss: () => void };

export function SaveSheet({ open, onDismiss }: Props) {
  return (
    <BottomSheet isPresented={open} onDismiss={onDismiss}>
      <RNHostView matchContents={{ vertical: true }}>
        <GestureHandlerRootView style={{ paddingVertical: 16 }}>
          <Button
            title="Save"
            onPress={() => toast('Saved', { toasterId: 'sheet' })}
          />
          <Toaster
            id="sheet"
            position="top-center"
            closeButton
            ToasterOverlayWrapper={SheetOverlay}
          />
        </GestureHandlerRootView>
      </RNHostView>
    </BottomSheet>
  );
}
```

### Keep taps outside the toast available

[TrueSheetOverlay](https://sheet.lodev09.com/guides/overlays) works with
Expo UI's sheet. In our Android test, taps outside the toast reached the
sheet and backdrop. The close button worked, but swiping did not dismiss
the toast.

```sh
pnpm add @lodev09/react-native-true-sheet@4.2.3
```

```tsx
export { TrueSheetOverlay as SheetOverlay } from '@lodev09/react-native-true-sheet';
```

### Enable swiping for a top toast

For swipe dismissal, put a `GestureHandlerRootView` **inside** the overlay.
Both versions below supported swiping, the close button and taps on sheet
controls below the overlay.

:::caution[Size the touch area for your content]
Empty space **inside** the 150 dp strip still intercepted taps, even with
`pointerEvents="box-none"`. A full-screen gesture root can block the entire
sheet. The example height fits one short top toast. Check your insets,
larger text and expanded stacks before choosing a height.
:::

With the same TrueSheet package, replace the re-export in
`SheetOverlay.tsx` with this wrapper.

```tsx
import type { PropsWithChildren } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TrueSheetOverlay } from '@lodev09/react-native-true-sheet';

export function SheetOverlay({ children }: PropsWithChildren) {
  return (
    <TrueSheetOverlay>
      <GestureHandlerRootView style={{ height: 150 }} pointerEvents="box-none">
        {children}
      </GestureHandlerRootView>
    </TrueSheetOverlay>
  );
}
```

If you prefer [react-native-z-view](https://github.com/intergalacticspacehighway/react-native-z-view),
install it instead and use this version of `SheetOverlay.tsx`. Give
the gesture root an explicit width and height. Passing `ZView` directly to
`ToasterOverlayWrapper` clipped the toast and blocked taps in our test.

```sh
pnpm add react-native-z-view@0.2.4
```

```tsx
import type { PropsWithChildren } from 'react';
import { useWindowDimensions } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ZView } from 'react-native-z-view';

export function SheetOverlay({ children }: PropsWithChildren) {
  const { width } = useWindowDimensions();
  return (
    <ZView>
      <GestureHandlerRootView
        style={{ width, height: 150 }}
        pointerEvents="box-none"
      >
        {children}
      </GestureHandlerRootView>
    </ZView>
  );
}
```

## Per-Toaster configuration

Each Toaster owns its own configuration. `visibleToasts`, `duration`,
`autoWiggleOnUpdate` and `pauseWhenPageIsHidden` apply only to that Toaster's
toasts, and stacking expansion is independent too — expanding the sheet's stack
leaves the root stack alone.

```tsx
<Toaster visibleToasts={3} duration={4000} />
<Toaster id="sheet" visibleToasts={1} duration={8000} fullWindowOverlay={false} />
```

Trimming to `visibleToasts` also happens per Toaster, so a busy root Toaster
never pushes out a toast belonging to the sheet.

## Lifetime

A named Toaster's toasts exist only while that Toaster is mounted. When it
unmounts — the sheet closes — its toasts are dropped, along with their timers.
Reopening the sheet starts empty. `onDismiss` and `onAutoClose` do **not** fire
for toasts removed this way, since nothing dismissed them.

The unnamed root Toaster behaves as before: unmounting it (during navigation, for
example) leaves its toasts in place.

Sending a toast to an `id` that has no mounted Toaster renders nothing yet —
the toast waits in the store with its auto-close timer **paused**, and appears
(timer started) once a Toaster for that channel mounts. So firing a toast just
before opening a sheet works regardless of timing. In development you'll also
get a warning naming the channel, since an unmounted channel is usually a typo
in `toasterId`.
