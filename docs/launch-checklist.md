# TCGping Launch Checklist

## Current Project Status

- Native Expo app is scaffolded and runs in Expo Go.
- iOS bundle export passes locally.
- Expo Doctor passes.
- EAS build, submit, metadata, and workflow config files are present.
- App Store metadata and starter legal policy drafts are present.

## Required Before Public Launch

- Create an Expo account and run `npx eas-cli@latest login`.
- Run `npx eas-cli@latest init` to attach this project to an EAS project ID.
- Create Apple Developer and Google Play Console accounts.
- Create matching app records:
  - iOS bundle ID: `com.tcgping.app`
  - Android package: `com.tcgping.app`
- Replace placeholder URLs in `store.config.json`, `.env.example`, and policy docs with live URLs.
- Replace placeholder App Review contact and demo account details in `store.config.json`.
- Add a real backend for accounts, pings, restock events, marketplace listings, transactions, ratings, moderation, and media storage.
- Add abuse reporting, blocking, listing moderation, and marketplace safety flows before public marketplace release.
- Add production authentication and password reset delivery.
- Add real privacy/data deletion flows.
- Prepare app screenshots for all required device sizes.
- Run TestFlight/internal testing before any public app store release.

## Build Commands

```powershell
npm run doctor
npm run bundle:ios
npm run bundle:android
npm run build:ios
npm run build:android
```

## Store Submission Commands

```powershell
npm run submit:ios
npm run submit:android
```

## Notes

The current in-app data is prototype data. Public launch should not happen until the backend and moderation systems are connected.
