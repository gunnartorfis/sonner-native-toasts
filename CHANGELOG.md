# Changelog

## [0.28.1](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.28.0...v0.28.1) (2026-12-22)


### Bug Fixes

* correct offsets for toasts of different heights ([7809a36](https://github.com/gunnartorfis/sonner-native-toasts/commit/7809a364b34a2afb1d7ac62cf260926d83b2f93d))
* count toasts with id 0 in offsets ([07aa43c](https://github.com/gunnartorfis/sonner-native-toasts/commit/07aa43cc71488e0b1336360d313833af9823c57d))
* prevent a crash when swiping a toast in a disallowed direction ([c5563bb](https://github.com/gunnartorfis/sonner-native-toasts/commit/c5563bbd27b6fd9f79f0b5ee914960477a9dfd41))
* resume auto-dismiss after a short left swipe ([0907b43](https://github.com/gunnartorfis/sonner-native-toasts/commit/0907b43e0afdb40efeae81cc03b86c23eee9834f))

# [0.28.0](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.27.0...v0.28.0) (2026-12-08)


### Bug Fixes

* allow disabling toast enter and exit animations ([1d7e65f](https://github.com/gunnartorfis/sonner-native-toasts/commit/1d7e65f45a1e7dd3fbb20c14f742019f80ae6f4d))
* let touches pass through full-width toast wrappers ([ebc2e9b](https://github.com/gunnartorfis/sonner-native-toasts/commit/ebc2e9bb83d3a5669c08170d11f78c048d851972))
* move pointerEvents to view style ([64e2cbc](https://github.com/gunnartorfis/sonner-native-toasts/commit/64e2cbcddff483e6048cc37d3565542de4a42ff0))
* only pass Reanimated hook dependencies on web ([2b45163](https://github.com/gunnartorfis/sonner-native-toasts/commit/2b451632f4dc5799c00332824785caa3ad0d5a28)), closes [#384](https://github.com/gunnartorfis/sonner-native-toasts/issues/384)
* start a swipe from rest and let a swipe-out finish, as Sonner web does ([c5170b9](https://github.com/gunnartorfis/sonner-native-toasts/commit/c5170b97fcd765f67433215486a4ed9981bbac19))


### Features

* add swipeDirections to swipe toasts away in several directions ([83b80a9](https://github.com/gunnartorfis/sonner-native-toasts/commit/83b80a9d73fead035bd281b3e67c757749e8d5d8))

# [0.27.0](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.26.5...v0.27.0) (2026-08-15)


### Bug Fixes

* address code-review findings on channel routing ([1f7debd](https://github.com/gunnartorfis/sonner-native-toasts/commit/1f7debd90d9bf71421f864da113f7f380522efa1))
* enable stacking on the example sheet Toaster ([3afddff](https://github.com/gunnartorfis/sonner-native-toasts/commit/3afddff749bec6ed93b0137b2e43d1fbd531d211))
* read channel state from the snapshot, not store accessors, in render ([43c9f61](https://github.com/gunnartorfis/sonner-native-toasts/commit/43c9f6105d0d02215cdea95c27a015d6d0df1ac5))


### Features

* defer named-channel auto-close timers until the channel mounts ([15b6881](https://github.com/gunnartorfis/sonner-native-toasts/commit/15b6881b4cbe5227079cd2bb46648f2af7d0920d))
* support multiple Toasters via named channels ([c157090](https://github.com/gunnartorfis/sonner-native-toasts/commit/c1570900a65236269fd06258eec3443fe3570af7))

## [0.26.5](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.26.4...v0.26.5) (2026-08-13)


### Bug Fixes

* address PR review findings on toast memoization ([fce1d13](https://github.com/gunnartorfis/sonner-native-toasts/commit/fce1d137f0dc33753732e1178b7154557f0ff850))
* cancel running timer when a toast updates to infinite duration ([39902d5](https://github.com/gunnartorfis/sonner-native-toasts/commit/39902d5aeba69bbdff9dc1100dda2e44302c3985))
* place default-position toasts in the configured container ([1c53bd4](https://github.com/gunnartorfis/sonner-native-toasts/commit/1c53bd4a2f0abcf45fa456efa0e197e93fcf1bce))


### Performance Improvements

* make positions cache interruption-safe; verify identity unconditionally ([d31f4e0](https://github.com/gunnartorfis/sonner-native-toasts/commit/d31f4e0049de9c0d6d2e4007cba9b2153b54ade3))
* memoize Toast and stabilize per-position props ([b12d6bd](https://github.com/gunnartorfis/sonner-native-toasts/commit/b12d6bdea52de6058f7e45f644900a7189e76802))

## [0.26.4](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.26.3...v0.26.4) (2026-06-29)


### Bug Fixes

* prevent spread from overwriting Toaster list key ([03f251b](https://github.com/gunnartorfis/sonner-native-toasts/commit/03f251b736239ba352b094caf8ab075c943c0d8a))

## [0.26.3](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.26.2...v0.26.3) (2026-06-22)


### Bug Fixes

* free toastRefs entries when toasts are removed ([d9410a3](https://github.com/gunnartorfis/sonner-native-toasts/commit/d9410a31cba9f071a4da2e71d340bef065fa41ef))
* use useWindowDimensions so swipe/stack width tracks rotation ([4f9172d](https://github.com/gunnartorfis/sonner-native-toasts/commit/4f9172d74cd0684834e900ca721322474c9349ae))

## [0.26.2](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.26.1...v0.26.2) (2026-06-16)


### Bug Fixes

* widen peer dep ranges to floors for worklets and gesture-handler ([e64259c](https://github.com/gunnartorfis/sonner-native-toasts/commit/e64259c347b4093e1bceaec7669990993349e734)), closes [#315](https://github.com/gunnartorfis/sonner-native-toasts/issues/315)

## [0.26.1](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.26.0...v0.26.1) (2026-06-04)


### Bug Fixes

* fall back to measureInWindow when getBoundingClientRect unavailable ([79b42cc](https://github.com/gunnartorfis/sonner-native-toasts/commit/79b42cc83d0e89c2c5ab7d1850324294ca25647f))
* guard stale measureInWindow callbacks with effect cleanup ([e2e17d1](https://github.com/gunnartorfis/sonner-native-toasts/commit/e2e17d176cfb2297079885c850284aab306b80a8))

# [0.26.0](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.25.3...v0.26.0) (2026-06-02)


### Features

* add allowFontScaling and maxFontSizeMultiplier props ([d3b612d](https://github.com/gunnartorfis/sonner-native-toasts/commit/d3b612dcf2538702f3532bfe4cb17f8d6fea21a4)), closes [#310](https://github.com/gunnartorfis/sonner-native-toasts/issues/310)
* **example:** add allowFontScaling and maxFontSizeMultiplier controls ([280e895](https://github.com/gunnartorfis/sonner-native-toasts/commit/280e895a944be34eb2302371f9bac7e08a03bbe6))

## [0.25.3](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.25.2...v0.25.3) (2026-06-02)


### Features

* customize enter/exit animations ([#321](https://github.com/gunnartorfis/sonner-native-toasts/issues/321)) ([d8e5a34](https://github.com/gunnartorfis/sonner-native-toasts/commit/d8e5a34eb1b00f00065a9c3b8f91adad1d2ccd06)), closes [#318](https://github.com/gunnartorfis/sonner-native-toasts/issues/318)

## [0.25.2](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.25.1...v0.25.2) (2026-06-02)

## [0.25.1](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.25.0...v0.25.1) (2026-05-16)


### Bug Fixes

* **android:** elevate positioner above react-native-screens ([#319](https://github.com/gunnartorfis/sonner-native-toasts/issues/319)) ([9a15f18](https://github.com/gunnartorfis/sonner-native-toasts/commit/9a15f18fdd7529ffa0218356cb9fdd95de46aaf7)), closes [#316](https://github.com/gunnartorfis/sonner-native-toasts/issues/316)
* widen react-native-worklets peer range to ^0.8.0 ([#320](https://github.com/gunnartorfis/sonner-native-toasts/issues/320)) ([e588a1d](https://github.com/gunnartorfis/sonner-native-toasts/commit/e588a1dff2524c3f2be7301653103cb0c7c64e69)), closes [#315](https://github.com/gunnartorfis/sonner-native-toasts/issues/315)

# [0.25.0](https://github.com/gunnartorfis/sonner-native-toasts/compare/v0.24.0...v0.25.0) (2026-04-29)

A big release. Stacking toasts, a New Architecture–only rewrite of measurement, an external state store, and a full migration to pnpm.

### ⚠ BREAKING CHANGES

- **React Native New Architecture is required.** Toast height measurement now uses synchronous `useLayoutEffect` + `getBoundingClientRect()`. The legacy `onLayout` fallback was removed — old architecture builds are no longer supported.

### Features

- **Stacking toasts.** New iOS-style stack: incoming toasts pile on top of each other with scale/translate animations instead of pushing siblings out. Tap the stack to expand into a list, tap outside to collapse. Heights are measured per-toast so stacks of different-sized toasts line up correctly.
  - `enableStacking` prop on `<Toaster>` (default: `false`)
  - `gap` prop controls spacing between toasts when expanded
  - Works at all positions; bottom and center stack downward-mirrored
- **Reduce Motion support.** When the OS Reduce Motion setting is on, entrance/exit animations are skipped.
- **Promise toasts inherit styles.** `success` / `error` style overrides on a promise toast now flow through to the resolved/rejected state.

### State management rewrite

The toast store moved out of React state into an external observable store. `<Toaster>` and the `toast()` API now subscribe through a stable handler instead of re-rendering the whole tree on every change. Net effect: fewer wasted renders, simpler internals, and `toast()` works identically whether or not a `<Toaster>` is mounted yet.

### Performance

- Split the toast context so stable config and dynamic state re-render independently.
- Memoized per-toast styles; replaced O(n) lookups with O(1) Map indexes.
- Killed a re-render cascade where every toast re-rendered on any height change.
- Removed redundant `useSyncExternalStore` wrapping in `ToasterUI`.

### Bug fixes

- Center position now anchors at the vertical midline and mirrors bottom stacking.
- Bottom-center safe-area handling fixed.
- `onAutoClose` no longer fires twice; `areActionsEqual` no longer reports false positives.
- Numeric toast IDs (including `id=0`) work everywhere — timer resume, wiggle guard, stale-height cleanup.
- Promise toast height is reset on state transition so the resolved toast doesn't inherit the loading toast's size.
- Stale `toastHeights` entries are cleared when toasts are shifted out.
- Android: absolute positioning moved outside `ToastSwipeHandler` so swipe gestures hit-test correctly.
- Close button on stacked-and-expanded toasts now dismisses explicitly.
- Typo: `possiblePossition` → `possiblePosition`.
- TypeScript: all errors in `src` and the example app resolved; type exports and toast prop spread order restored.

### Tooling & infra

- **Migrated from yarn to pnpm.** Workspaces, CI cache, and Netlify docs build all use pnpm now.
- Upgraded to ESLint 10 (flat config); dropped unused lint deps.
- Added unit tests and a CI workflow (Node 22, shared setup action).
- Aligned and deduplicated dependency versions across workspaces.
- Example app rewritten with Expo Router, native UI, and a settings screen for live Toaster config.



# [0.24.0](https://github.com/gunnartorfis/react-native-reanimated-toasts/compare/v0.23.1...v0.24.0) (2026-04-01)


### Features

* allow toast text container to be styled ([22d2e80](https://github.com/gunnartorfis/react-native-reanimated-toasts/commit/22d2e80ed970c9dfd84a9b6934520fb3e5c3d929))

## [0.23.1](https://github.com/gunnartorfis/react-native-reanimated-toasts/compare/v0.23.0...v0.23.1) (2026-02-11)


### Bug Fixes

* remove early return to resume timer after tap or slight drag ([4e7692d](https://github.com/gunnartorfis/react-native-reanimated-toasts/commit/4e7692d38c9e1e41f5ac615aa12f52995affb209))

# [0.23.0](https://github.com/gunnartorfis/react-native-reanimated-toasts/compare/v0.23.0-beta.1...v0.23.0) (2026-01-11)


### Bug Fixes

* explicitly merge styles ([4db13b3](https://github.com/gunnartorfis/react-native-reanimated-toasts/commit/4db13b3aedfda94f632033122c89891c9fd9b9fc))


### Features

* adding positionerStyle property ([9f71bae](https://github.com/gunnartorfis/react-native-reanimated-toasts/commit/9f71baeb3f387a53986dc89afba8c7e1000684e1))
* allow styles to be passed to promise toasts through api ([cc74fb8](https://github.com/gunnartorfis/react-native-reanimated-toasts/commit/cc74fb8783da82715e8a8e80b1095c0ff2c307ce))

# [0.23.0-beta.1](https://github.com/gunnartorfis/react-native-reanimated-toasts/compare/v0.23.0-beta.0...v0.23.0-beta.1) (2025-12-18)

# [0.23.0-beta.0](https://github.com/gunnartorfis/react-native-reanimated-toasts/compare/v0.22.2...v0.23.0-beta.0) (2025-12-18)



# [0.22.0-beta.0](https://github.com/gunnartorfis/react-native-reanimated-toasts/compare/v0.22.2...v0.23.0-beta.0) (2025-07-05)

## [0.22.2](https://github.com/gunnartorfis/sonner-native/compare/v0.22.1...v0.22.2) (2025-12-18)

## [0.22.1](https://github.com/gunnartorfis/sonner-native/compare/v0.22.0...v0.22.1) (2025-12-17)

# [0.22.0](https://github.com/gunnartorfis/sonner-native/compare/v0.21.2...v0.22.0) (2025-12-17)


### Features

* add backgroundComponent prop for custom toast backgrounds ([b2940c5](https://github.com/gunnartorfis/sonner-native/commit/b2940c527e96c858ef3397e2e523c47776916fb5))
* allow variant-specific default styles in Toaster ([96d9bed](https://github.com/gunnartorfis/sonner-native/commit/96d9bedb33d9d199e28a2ad1617b2bde6d21e54e))

## [0.21.2](https://github.com/gunnartorfis/sonner-native/compare/v0.21.1...v0.21.2) (2025-12-01)


### Bug Fixes

* **app:** android ghost element ([1ed8a62](https://github.com/gunnartorfis/sonner-native/commit/1ed8a6245b4c8557f40858553ad986c2a5ec5062))

## [0.21.1](https://github.com/gunnartorfis/sonner-native/compare/v0.21.0...v0.21.1) (2025-08-28)


### Bug Fixes

* fixes flicker caused by two animations trying animating the same view and property ([89d606c](https://github.com/gunnartorfis/sonner-native/commit/89d606c9497d1220ba83a34e0d1b3bd223ebf47a))

# [0.21.0](https://github.com/gunnartorfis/sonner-native/compare/v0.20.0...v0.21.0) (2025-06-10)


### Features

* add elastic resistance for toast wrong-direction gestures ([bb345b4](https://github.com/gunnartorfis/sonner-native/commit/bb345b4b7d265af660a26df7476871214e04f38c))

# [0.20.0](https://github.com/gunnartorfis/sonner-native/compare/v0.20.0-beta.0...v0.20.0) (2025-05-14)

# [0.20.0-beta.0](https://github.com/gunnartorfis/sonner-native/compare/v0.19.1...v0.20.0-beta.0) (2025-05-14)


### Bug Fixes

* attempt to fix android crash ([4c9f042](https://github.com/gunnartorfis/sonner-native/commit/4c9f04272a9c73332fb563ca1bf7a3946dafc2e4))

## [0.19.1](https://github.com/gunnartorfis/sonner-native/compare/v0.19.0...v0.19.1) (2025-05-10)


### Bug Fixes

* temporarily disable opacity gesture animation on Android ([350ac2f](https://github.com/gunnartorfis/sonner-native/commit/350ac2ffc14f190449ea3deda3d5408c5512457d))
* the missed style props for the toaster props ([27200a1](https://github.com/gunnartorfis/sonner-native/commit/27200a1c959431b1bd0d401cdb10d173c4708089))

# [0.19.0](https://github.com/gunnartorfis/sonner-native/compare/v0.18.1...v0.19.0) (2025-04-01)


### Features

* centered toasts ([d0648d4](https://github.com/gunnartorfis/sonner-native/commit/d0648d4f2c327d1912b41ee9d98dede9b728df52))

## [0.18.1](https://github.com/gunnartorfis/sonner-native/compare/v0.18.0...v0.18.1) (2025-04-01)


### Bug Fixes

* key missing prop ([1158284](https://github.com/gunnartorfis/sonner-native/commit/115828487d06ae88dc357c5c76f8197fe8c11644))

# [0.18.0](https://github.com/gunnartorfis/sonner-native/compare/v0.18.0-beta.0...v0.18.0) (2025-03-31)

# [0.18.0-beta.0](https://github.com/gunnartorfis/sonner-native/compare/v0.17.0...v0.18.0-beta.0) (2025-03-29)


### Bug Fixes

* bottom positioned toast animation fix ([8196552](https://github.com/gunnartorfis/sonner-native/commit/8196552ad02df1272d5e5f9a81dbe1d8b98d8201))
* set full width to ToastWrapper by default ([5b196ca](https://github.com/gunnartorfis/sonner-native/commit/5b196ca6d2e93ae9a0826d49fcfaf9c7689e3edb))
* updating toasts race condition ([393f6bb](https://github.com/gunnartorfis/sonner-native/commit/393f6bb1773764f2f5993f835de4559e62d7f97a))


### Features

* add a ToastWrapper to wrap the toast with a custom component ([0040467](https://github.com/gunnartorfis/sonner-native/commit/00404676261ce38fa99d513faddb4de19fe058ea))

# [0.17.0](https://github.com/gunnartorfis/sonner-native/compare/v0.16.2...v0.17.0) (2025-02-04)

## [0.16.2](https://github.com/gunnartorfis/sonner-native/compare/v0.16.1...v0.16.2) (2024-12-10)

### Bug Fixes

- let animation finish before hiding toasts ([cf4ed8e](https://github.com/gunnartorfis/sonner-native/commit/cf4ed8e9bcdb024dd36bacecde85cbe82d4720d9))

## [0.16.1](https://github.com/gunnartorfis/sonner-native/compare/v0.16.0...v0.16.1) (2024-11-19)

### Bug Fixes

- custom jsx component breaks animation ([fab7d6f](https://github.com/gunnartorfis/sonner-native/commit/fab7d6f77b5b058c0940069d5059dc07007fc612))
- render custom jsx in if block and use ToastSwipeHandler with memoized props ([61e5ead](https://github.com/gunnartorfis/sonner-native/commit/61e5ead8c34631cca7aa9233b06f50049193792d))

# [0.16.0](https://github.com/gunnartorfis/sonner-native/compare/v0.16.0-beta.0...v0.16.0) (2024-11-05)

# [0.16.0-beta.0](https://github.com/gunnartorfis/sonner-native/compare/v0.15.0...v0.16.0-beta.0) (2024-10-27)

### Bug Fixes

- conditional full window overlay ([d6f8990](https://github.com/gunnartorfis/sonner-native/commit/d6f899041e5553fa76b5a03b5bb8f0ba800da3b3))

# [0.15.0](https://github.com/gunnartorfis/sonner-native/compare/v0.14.2...v0.15.0) (2024-10-04)

### Bug Fixes

- prettier ([8dc3666](https://github.com/gunnartorfis/sonner-native/commit/8dc36660188d15a5e9806b0a1605332f29bc30bc))
- type guard ([d594e08](https://github.com/gunnartorfis/sonner-native/commit/d594e08aa1eceeded5e2b30fcee640a4e3624b0e))

### Features

- added customizeable close button ([98855df](https://github.com/gunnartorfis/sonner-native/commit/98855df50357f28056701093ccf71f2de916f49a))

## [0.14.2](https://github.com/gunnartorfis/sonner-native/compare/v0.14.1...v0.14.2) (2024-09-22)

### Bug Fixes

- add missing worklet directive ([b5796de](https://github.com/gunnartorfis/sonner-native/commit/b5796de6d71727e7a0152c50f8af5e0b9e2e1e57))

## [0.14.1](https://github.com/gunnartorfis/sonner-native/compare/v0.14.0...v0.14.1) (2024-09-20)

### Bug Fixes

- close button press didn't trigger dismiss ([d83a529](https://github.com/gunnartorfis/sonner-native/commit/d83a529dbf4f4ad3d851bdccf3104eb2588173d3))

# [0.14.0](https://github.com/gunnartorfis/sonner-native/compare/v0.13.0...v0.14.0) (2024-09-19)

### Bug Fixes

- android action onclick ([5e8a4b0](https://github.com/gunnartorfis/sonner-native/commit/5e8a4b015f0f429d66433504b250cf0250bfa6ff))
- handle dismissible false with onPress ([c10b936](https://github.com/gunnartorfis/sonner-native/commit/c10b9365c342f9bcd7070ff79c4361e7c7ce06b7))
- toastOption.style wasn't applied ([b13ea69](https://github.com/gunnartorfis/sonner-native/commit/b13ea694fe77610552065deecde7c2225f8f4b71))

### Features

- add onPress ([102e092](https://github.com/gunnartorfis/sonner-native/commit/102e09286ad94037b7690d30db24185b8bdfeb06))
- toast.promise error option can be a callback fn or a string ([89d0872](https://github.com/gunnartorfis/sonner-native/commit/89d0872f5625d617c745dbf589efb0e7c3ac7e3f))

# [0.13.0](https://github.com/gunnartorfis/sonner-native/compare/v0.12.1...v0.13.0) (2024-09-14)

### Bug Fixes

- await the promise to be able to catch its error and render an error toast ([671fb5d](https://github.com/gunnartorfis/sonner-native/commit/671fb5de87058eb29238cd80ae6a0370a4c37fb6))
- bottom positioned toast should swipe down ([6051c62](https://github.com/gunnartorfis/sonner-native/commit/6051c62122935c02eb85090cdd0743064d835155))
- corrected typo in "swipeToDismissDirection" prop ([f2c9788](https://github.com/gunnartorfis/sonner-native/commit/f2c97888e033eea0c50f9a9b52256d34cca22211))
- renamed "ivertProps" to "invertProps" in "use-colors.ts" ([411ecf2](https://github.com/gunnartorfis/sonner-native/commit/411ecf2025d598c425bf4726aec673ac0cc402f7))

### Features

- rich colors support ([4a3d3e3](https://github.com/gunnartorfis/sonner-native/commit/4a3d3e33a58cc522d3ae589b897183cc77a11896))

## [0.12.1](https://github.com/gunnartorfis/sonner-native/compare/v0.12.0...v0.12.1) (2024-09-11)

### Bug Fixes

- crash when trying to wiggle duration Infinity ([3e81b34](https://github.com/gunnartorfis/sonner-native/commit/3e81b34313ea11d942bf6a53390f0b9fef29a95e))

# [0.12.0](https://github.com/gunnartorfis/sonner-native/compare/v0.12.0-alpha.0...v0.12.0) (2024-09-11)

### Bug Fixes

- reset duration on wiggle ([e927659](https://github.com/gunnartorfis/sonner-native/commit/e927659c0a5a6aef3902c83a8b06295f2f9dab2f))

# [0.12.0-alpha.0](https://github.com/gunnartorfis/sonner-native/compare/v0.11.0...v0.12.0-alpha.0) (2024-09-11)

### Features

- wiggle toasts on update + toast.wiggle() ([de60ddc](https://github.com/gunnartorfis/sonner-native/commit/de60ddc8ef53781a3e3c2094b62c10f6fbee9c2f))

# [0.11.0](https://github.com/gunnartorfis/sonner-native/compare/v0.10.1...v0.11.0) (2024-09-11)

### Features

- more accurately represent Sonner's way of styling via the Toaster ([aefd6c4](https://github.com/gunnartorfis/sonner-native/commit/aefd6c492fec42fb44f0f6adba2dc7a6de8f7d13))

## [0.10.1](https://github.com/gunnartorfis/sonner-native/compare/v0.10.0...v0.10.1) (2024-09-10)

# [0.10.0](https://github.com/gunnartorfis/sonner-native/compare/v0.9.2...v0.10.0) (2024-09-10)

### Features

- wrap Toaster with the ToasterOverlayWrapper prop ([e1dee05](https://github.com/gunnartorfis/sonner-native/commit/e1dee05a6af4d979b30426169c4e677dea548915))

## [0.9.2](https://github.com/gunnartorfis/sonner-native/compare/v0.9.1...v0.9.2) (2024-09-10)

### Bug Fixes

- custom icons not rendering with <CssInterop.xx /> ([c7f281d](https://github.com/gunnartorfis/sonner-native/commit/c7f281dad5539ecaffee55066c7112c5c4198331))
- theme was not used when passed to Toaster ([34904f5](https://github.com/gunnartorfis/sonner-native/commit/34904f56403ba39bef0857c041928f255f882260))

## [0.9.1](https://github.com/gunnartorfis/sonner-native/compare/v0.9.0...v0.9.1) (2024-09-09)

### Bug Fixes

- updating toasts is now more stable ([2260ed7](https://github.com/gunnartorfis/sonner-native/commit/2260ed7aaf2355ba5f01aeb5174b2773ac06664d))

# [0.9.0](https://github.com/gunnartorfis/sonner-native/compare/v0.8.3...v0.9.0) (2024-09-09)

### Bug Fixes

- custom id was trying to update an existing toast ([83f2f49](https://github.com/gunnartorfis/sonner-native/commit/83f2f497e5f3ce715d7f50fc2a635b2de384895c))
- passing invert to toast() now works ([4de18df](https://github.com/gunnartorfis/sonner-native/commit/4de18df8b058f26da98db50cad00bfa066610787))
- pull request template directory ([0dab465](https://github.com/gunnartorfis/sonner-native/commit/0dab465243b1a9b2d1bbdffe2b0f88bd56470f87))
- remove hard code ([8eed260](https://github.com/gunnartorfis/sonner-native/commit/8eed2605464f6f4de222b07653dcf4aeec222de2))

### Features

- add pull request template ([afb4daa](https://github.com/gunnartorfis/sonner-native/commit/afb4daacce8a906acaa008a92246b2731e28fae0))

## [0.8.3](https://github.com/gunnartorfis/sonner-native/compare/v0.8.2...v0.8.3) (2024-09-09)

### Bug Fixes

- respect the gap value passed via <Toaster /> ([2cb5f02](https://github.com/gunnartorfis/sonner-native/commit/2cb5f022e99eb5a7655f85b1a49fd6c6163dc4c0))

## [0.8.2](https://github.com/gunnartorfis/sonner-native/compare/v0.8.1...v0.8.2) (2024-09-09)

## [0.8.1](https://github.com/gunnartorfis/sonner-native/compare/v0.8.0...v0.8.1) (2024-09-09)

### Bug Fixes

- warning by y gesture handler ([3e11b91](https://github.com/gunnartorfis/sonner-native/commit/3e11b91b747abd13b2aed08f45632ad634f9ed1d))

# [0.8.0](https://github.com/gunnartorfis/sonner-native/compare/v0.7.0...v0.8.0) (2024-09-08)

### Features

- dynamic positioning ([676cbc7](https://github.com/gunnartorfis/sonner-native/commit/676cbc7e8c92c691e953313e3432245c2cf86dca))
- important accessibility settings for Androi ([a663f65](https://github.com/gunnartorfis/sonner-native/commit/a663f650c2db8bd1ccd91640dc89f992644d03a8))

# [0.7.0](https://github.com/gunnartorfis/sonner-native/compare/v0.6.0...v0.7.0) (2024-09-08)

### Bug Fixes

- bottom bars weren't tappable with custom offset ([cc664a5](https://github.com/gunnartorfis/sonner-native/commit/cc664a5df352c8bbe16f2c3e681b043cd3156c30))

### Features

- custom loading icon ([881ab67](https://github.com/gunnartorfis/sonner-native/commit/881ab67e6690f66c35ed97b88855dccbde0f3427))
- pause timer when app enters background ([2a1a2c5](https://github.com/gunnartorfis/sonner-native/commit/2a1a2c5c2c9255b9cc465228ca19bd9c4397dcfe))
- pause timer when app enters background ([d6e04e7](https://github.com/gunnartorfis/sonner-native/commit/d6e04e715938f63189fc5660f19b9cbd851fee49))
- remove cn as dependency and add is as a prop ([464d800](https://github.com/gunnartorfis/sonner-native/commit/464d800a56201c3932b64e698c94c0dddd2a8044))
- warning variant ([4cc58e8](https://github.com/gunnartorfis/sonner-native/commit/4cc58e8aed0c3635fe82b9b23bb4ec41ba990602))

# [0.6.0](https://github.com/gunnartorfis/sonner-native/compare/v0.5.0...v0.6.0) (2024-09-08)

### Features

- offset support ([6f37c36](https://github.com/gunnartorfis/sonner-native/commit/6f37c36d8a6f1aaf3069af199789c52e2a47b96d))

# [0.5.0](https://github.com/gunnartorfis/sonner-native/compare/v0.4.1...v0.5.0) (2024-09-07)

### Bug Fixes

- import path ([74b53b8](https://github.com/gunnartorfis/sonner-native/commit/74b53b8e3facb7c15ef06b3cfc12028ab2dfdb15))

### Features

- action as jsx ([bcca41a](https://github.com/gunnartorfis/sonner-native/commit/bcca41a45173e7dab64b2770629125ab095f38ff))
- cancel button ([0c5892b](https://github.com/gunnartorfis/sonner-native/commit/0c5892b705daed5403f8900e43b7579fd5d6ee52))
- loading variant ([f05f641](https://github.com/gunnartorfis/sonner-native/commit/f05f6413531fa4fc2d30869969973b80f96b4688))

## [0.4.1](https://github.com/gunnartorfis/sonner-native/compare/v0.4.0...v0.4.1) (2024-09-07)

### Bug Fixes

- import relative ([98e727b](https://github.com/gunnartorfis/sonner-native/commit/98e727b905bacfbe5f63d708967ef70964fde291))

# [0.4.0](https://github.com/gunnartorfis/sonner-native/compare/v0.3.9...v0.4.0) (2024-09-06)

### Bug Fixes

- matching sonner's api more, refactor types ([eba154a](https://github.com/gunnartorfis/sonner-native/commit/eba154a4c4a1f366ff17dd8fd177fbcd78e0c465))
- reset duration on toast update ([aabb673](https://github.com/gunnartorfis/sonner-native/commit/aabb673746935b4e47ff2ac2beb23e9da3023b3c))
- separate onDismiss & onAutoClose callbacks ([9122f22](https://github.com/gunnartorfis/sonner-native/commit/9122f22fcf48cb00e753b2545d08bd1a52c5cff5))

### Features

- closeButton prop to show X or not ([22b64a6](https://github.com/gunnartorfis/sonner-native/commit/22b64a61decc0ec21daa8dcb7bd29465a2d195d2))
- custom icons ([481903b](https://github.com/gunnartorfis/sonner-native/commit/481903bf630d3cdf18e4233971a4f428c7efd51a))
- custom icons ([d7c4829](https://github.com/gunnartorfis/sonner-native/commit/d7c48295f7577843d3153a8fc6fce1de5d612e65))
- customize toasts with styles ([876eaaa](https://github.com/gunnartorfis/sonner-native/commit/876eaaa96f653b256bf4621e157a75eea5402345))
- dismissible prop to make a toast non-swipable nor X to close ([130a1ef](https://github.com/gunnartorfis/sonner-native/commit/130a1efe42f63f3a791b96af3fbdad1624c855bd))
- fully customizable, every view with style ([9e53391](https://github.com/gunnartorfis/sonner-native/commit/9e53391cafcae8e3e04ca8eb9c91621390eb75d8))
- invert prop ([8887cd3](https://github.com/gunnartorfis/sonner-native/commit/8887cd3e7f99b6c733d35f0e43f2429b7adb24d6))
- new onAutoClose callback ([dc28ea9](https://github.com/gunnartorfis/sonner-native/commit/dc28ea9e721957dec156a9178f977fd8ef5a3c0d))
- support Infinity duration ([47ac273](https://github.com/gunnartorfis/sonner-native/commit/47ac27368febde1e73231855a7a5d5135a53310d))
- toast.dismiss() ([5b996ec](https://github.com/gunnartorfis/sonner-native/commit/5b996ecdd6d8f6318d57cb40984ae32e8d9bf3b0))
- unstyled prop to Toaster ([ff56e30](https://github.com/gunnartorfis/sonner-native/commit/ff56e30ef40ad70d510e4814ea5ce7a503bfa352))

## [0.3.9](https://github.com/gunnartorfis/sonner-native/compare/v0.3.8...v0.3.9) (2024-09-05)

## [0.3.8](https://github.com/gunnartorfis/sonner-native/compare/v0.3.7...v0.3.8) (2024-09-05)

## [0.3.7](https://github.com/gunnartorfis/sonner-native/compare/v0.3.6...v0.3.7) (2024-09-05)

### Bug Fixes

- android tweaks ([f14f59e](https://github.com/gunnartorfis/sonner-native/commit/f14f59e28fe5e248052286a5a39f678dd5538644))

## [0.3.6](https://github.com/gunnartorfis/sonner-native/compare/v0.3.5...v0.3.6) (2024-09-05)

### Bug Fixes

- toaster default values ([ea9f397](https://github.com/gunnartorfis/sonner-native/commit/ea9f397a7fb1a3e0429a9fb999e1a6465b4e7d86))

## [0.3.5](https://github.com/gunnartorfis/sonner-native/compare/v0.3.4...v0.3.5) (2024-09-05)

## [0.3.4](https://github.com/gunnartorfis/sonner-native/compare/v0.3.3...v0.3.4) (2024-09-05)

## [0.3.3](https://github.com/gunnartorfis/sonner-native/compare/v0.3.2...v0.3.3) (2024-09-05)

## [0.3.2](https://github.com/gunnartorfis/sonner-native/compare/v0.3.1...v0.3.2) (2024-09-05)

## [0.3.1](https://github.com/gunnartorfis/sonner-native/compare/v0.3.0...v0.3.1) (2024-09-05)
