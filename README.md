# Loan EMI Calculator & Lead Tracker

A small React Native app written in TypeScript (Expo SDK 54, React Navigation).

## Features
- **EMI calculator:** reducing-balance EMI, total interest and total payment, updated live.
- **Lead tracker:** add loan leads with validation (name, 10-digit Indian mobile, amount, loan type), tap a status chip to move a lead through New, Contacted, Applied, Disbursed, Rejected, filter by status, delete, and keep data on the device with AsyncStorage.
- Strict TypeScript, typed navigation, and unit tests for the EMI maths.

## Run
```bash
npm install
npx expo start      # scan the QR code with Expo Go
npm run typecheck   # tsc --noEmit
npm test            # needs Node 22.6+
```

## Structure
```
App.tsx                 tab navigation
src/screens/            EmiScreen, LeadsScreen
src/components/         Chip
src/utils/emi.ts        EMI formula (+ emi.test.ts)
src/storage.ts          AsyncStorage helpers
src/types.ts            shared types
```

## Screenshots
Add 2 or 3 screenshots here.
