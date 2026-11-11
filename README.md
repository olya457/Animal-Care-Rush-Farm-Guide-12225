# Animal Care Rush Farm Guide

React Native + TypeScript application with React Navigation native stacks and five persistent bottom tabs. Uses only the images bundled in `src/assets`.

## Run

Use Node 22.11 or newer.

```sh
npm install
npm start
npm run ios
npm run android
```

For iOS, install CocoaPods dependencies after changing native packages:

```sh
cd ios
pod install
```

## Structure

- `src/assets`: descriptively named local images.
- `src/components`: shared responsive UI and audio import/player.
- `src/data`: animal profiles and structured reference content from the supplied material.
- `src/navigation`: typed routes, native stacks and bottom tabs.
- `src/screens`: onboarding and five feature areas.
- `src/storage`: serialized AsyncStorage persistence for onboarding, contacts, notes, checklists, inspections and imported recording locations.
- `src/theme`: shared colors.
- `src/utils`: feeding, behavior and inspection assessment logic.

## Features

The splash displays local background and logo images with a four-second native seed-bounce loading animation. First launch opens five onboarding pages; subsequent launches open the main app. The introduction can be replayed from Settings.

Care includes eight searchable species, daily routines, species-positioned body markers, notes and seven-item checklists. Feeding includes 16 detailed feed records, 49 selectable foods, five life stages, a conservative species-aware considerations checker, and daily observation routines. Behavior includes species-specific signals, comparisons, a four-question check, and a local audio library populated by the user. Comfort includes eight housing profiles, schematic interactive maps, five-area inspections, calculated recommendations and an improvement library. First aid includes six emergency categories, separate heat/cold instructions, veterinary dialing, eight supply entries and preparation checks.

No fictional contacts, notes, recordings or completed checks are preloaded. Reference content is bundled; user information is saved locally. Audio imports are copied into the application's document directory.

The supplied images do not include dedicated feed photos, housing photos or behavior-state comparison photos. Species photographs and labeled schematic housing plans are used where appropriate. Imported sound recordings are supplied by the user; the app does not download audio or images.

## Validation

```sh
npx tsc --noEmit
npm run lint
npm test -- --runInBand
```

Tests cover urgent behavior precedence, species and newborn feed rules, incomplete inspection counts, reference data integrity and storage restoration. Device testing should include audio import/playback, phone handoff, large accessibility fonts, process restart and both platforms before release.

## Learning, animation and adaptive displays

The Farm Learning Library contains five offline guides and ten English external resources. Search by title, topic or publisher; filter by format; save resources and mark them reviewed. These choices persist locally. External links open in the system browser; no video is downloaded automatically. University of Minnesota pages may restrict automated link checks; the links are to their public, indexed resource libraries.

Sources: [Iowa State University CFSPH](https://www.cfsph.iastate.edu/emergency-response/just-in-time-training/), [University of Minnesota Extension](https://extension.umn.edu/horse/horse-nutrition), and [Penn State Extension](https://extension.psu.edu/should-you-raise-poultry).

Layouts respond to actual window and content widths, rotation and accessibility text size. Compact screens use one or two grid columns; expanded layouts use four columns, a side navigation rail where there is room, and a list/detail learning layout. No navigation or form state is reset when the layout changes. iOS uses a window-scene lifecycle and supports landscape orientations.

The iOS `FarmRegionObserver` reads active division and occlusion regions from UIKit on iOS 27.1+. While an active fold divides the display, interactive content stays in a usable pane, away from the fold and camera region. Fully open displays use the wider responsive layout. Older iOS and Android use ordinary window resizing and safe areas. This is not an Android hinge-posture bridge.

Duo implementation follows [Apple’s preparation guidance](https://developer.apple.com/iphone-duo/prepare/) and the installed iOS 27.1 SDK headers. Simulator-target compilation and automated geometry tests do not replace hands-on testing of every fold posture.

Shared entrance transitions, press feedback, animated progress and subtle botanical accents cover the app screens. Animations stop on inactive screens and respect Reduce Motion. Onboarding uses an illustration/text split on wide screens and a scrollable composition on compact screens.

All 27 images use `farm-` filenames. Two identical extra gauze images were removed. The new care and first-aid photographs are connected to the learning library, emergency overviews and kit item details. The unused starter-screen package, unused direct Babel preset dependency, starter launch-screen branding and unused style were removed. Application source screens contain no comments.

The learning library includes English poultry care articles and a small-flock biosecurity video from University of Minnesota Extension. Nested columns measure their own width before laying out cards; portrait phones stack the learning list and preview. Navigation buttons share the app’s native press animation and respect Reduce Motion.
