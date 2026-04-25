# Inventory Manager

Simple Expo + React Native inventory app styled with NativeWind.

## What It Does
- Register a user (email + full name)
- Create and update a product
- Increase/decrease stock
- View stock transaction history

## Tech Stack
- Expo (React Native)
- NativeWind + Tailwind CSS
- React Context + Hooks

## Run Locally
1. Install dependencies:

```bash
npm install
```

2. Start Expo:

```bash
npx expo start
```

3. Run on web (recommended for this project):

```bash
npx expo start --web -c
```

## Project Structure
- `App.js`: Main app layout and tab navigation
- `src/screens`: App screens (`Registration`, `Product`, `History`)
- `src/components`: Reusable UI components (`Card`, `Button`, `Input`)
- `src/context/InventoryContext.js`: Global app state and actions
- `src/hooks/useInventory.js`: Context hook

## Notes
- Data is in-memory only (resets when app restarts).
