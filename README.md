# Cash ride apps

Original ride-hailing demo apps **Cash** (passenger) and **Cash Driver**. One repository, two Expo targets for iOS and Android. Branding, copy, colors, and assets are original. Maps use MapLibre with OpenStreetMap tiles and do not need a paid API key.

Payments and SMS are stubs. The demo never contacts a real provider.

## What you get

- Passenger: onboarding, phone or email sign-in with SMS stub, home map, pickup and destination search, ride class and price estimate, request, matching, driver assigned, arriving, trip in progress, complete, rating, payment stub, history and receipt, saved places, promotions placeholder, support, profile, settings, language.
- Driver: onboarding, document placeholders, SMS stub sign-in, home map, go online/offline, incoming request accept/decline, navigate to pickup, arrived, start trip, complete trip, earnings today and week, trip history, ratings, vehicle info, support, profile, settings, language.
- Languages: English, Russian, and European languages listed in the picker. The choice is stored on the device.
- Local demo backend: matching, trip state, history, and earnings stay on the device. No server is required.

Demo SMS code: `123456`

## Requirements

- Node.js 22+
- For a device: Expo Go that matches this SDK, or a development build
- iOS simulator builds need macOS. Android emulator needs Android Studio.

This project was built with Expo SDK 58.

## Install

```bash
npm install
```

## Run Cash (passenger)

```bash
npm run passenger
```

Then press `i` for the iOS simulator, `a` for Android, or scan the QR code with Expo Go.

Web (useful on machines without a simulator):

```bash
npm run passenger:web
```

## Run Cash Driver

```bash
npm run driver
```

Driver Metro uses port `8082` so it can run beside the passenger app.

Web:

```bash
npm run driver:web
```

From each app folder you can also use:

```bash
cd apps/cash && npx expo start
cd apps/cash-driver && npx expo start --port 8082
```

iOS: `npx expo start --ios` (macOS). Android: `npx expo start --android`.

## Checks

```bash
npm test
npm run typecheck
```

## Demo notes

- Location permission is requested on the home map. If it is denied or unavailable, the map falls back to a Warsaw pin.
- Passenger matching and trip progress are simulated on a timer so one device can complete a ride.
- Driver incoming requests appear a few seconds after going online.
- Card payment is a placeholder (`•••• 4242`). Cash is the default stub method.
- Document upload on the driver app only marks a placeholder as added.

## Project layout

```
apps/cash          Cash passenger app
apps/cash-driver   Cash Driver app
packages/shared    Theme, i18n, maps, demo backend, shared screens
```
