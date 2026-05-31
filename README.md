# Vitraun VTO Quickstart — React Native (Expo)

Minimal example with `@vitraun/react-native` (WebView + embed-init) against the **production** Vitraun API.

## Prerequisites

- Node.js ≥ 20.19.4
- **merchant-id** and **widget-id** from the Vitraun panel
- Panel: **`allowWebView: true`** + registered bundle ID / package name

## Setup

```bash
cp .env.example .env
# Edit .env with your keys (match bundle ID / package name in app.config.js)
npm install
```

Leave `EXPO_PUBLIC_TRYON_ENV` empty for production.

## Run

```bash
npm run ios:dev
```

First run builds the native app (`expo-dev-client`). Later: `npm start` and open the dev client on the simulator.

```bash
npm run android:dev
```

## Files to customize

| File | Purpose |
|------|---------|
| `.env` | Merchant and widget keys |
| `app.config.js` | Bundle ID, camera permission |
| `src/cart/handle-vitraun-cart-event.ts` | Cart / checkout events |

## Local Vitraun stack

This quickstart targets production. For a **private local deployment** (hosts, TLS, dev build, simulator setup), see [React Native — stack local](https://docs.vitraun.com/pt-BR/development/integration/react-native-local-stack) in the Vitraun docs.

## Next steps

- Wire `handle-vitraun-cart-event.ts` to your native cart
- Package README: [`@vitraun/react-native`](https://www.npmjs.com/package/@vitraun/react-native)
