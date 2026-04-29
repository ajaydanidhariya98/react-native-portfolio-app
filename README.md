# Portfolio Showcase

A bare React Native portfolio showcase app for Android. It uses the React Native
Community CLI template, no Expo, and a clean dark interface with three screens:

- Home screen with developer intro
- Projects list screen with cards
- Project detail screen with screenshots, features, demo link, and WhatsApp CTA

## Folder Structure

```text
src/
  components/
    Pill.tsx
    PrimaryButton.tsx
    ProjectCard.tsx
    ScreenshotMockup.tsx
    TopBar.tsx
  config/
    contact.ts
  data/
    projects.ts
  navigation/
    AppNavigator.tsx
  screens/
    HomeScreen.tsx
    ProjectDetailScreen.tsx
    ProjectsScreen.tsx
  theme/
    colors.ts
    layout.ts
  utils/
    openExternalUrl.ts
```

## Run On Android

Install dependencies:

```sh
npm install
```

Start Metro:

```sh
npm start
```

In another terminal, run Android:

```sh
npm run android
```

## Customize

- Update project content in `src/data/projects.ts`.
- Update the WhatsApp phone number in `src/config/contact.ts`.
- Adjust colors and spacing in `src/theme/`.
