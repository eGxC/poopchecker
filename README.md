# GoPoop - Bowel Movement Tracker

Track your poop, understand your gut health.

## Overview

GoPoop is a lightweight health-tracking mobile application that helps users record, analyze, and understand their bowel movement data using the internationally recognized Bristol Stool Scale.

## Features

### Core Features
- **Poop Record**: One-tap recording with Bristol Stool Scale (Types 1-7)
- **Health Analysis**: Automatic analysis based on Bristol Stool Scale
- **Reports**: Daily, weekly, and monthly summaries
- **Multilingual**: Support for 6 languages (EN, ZH, VI, JA, KO, TH)
- **Local Storage**: SQLite database for offline-first experience
- **Privacy-First**: All data stored locally on device

### Tech Stack
- **Framework**: Expo (React Native)
- **Routing**: Expo Router
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Database**: Expo SQLite
- **Localization**: i18n-js + expo-localization
- **Language**: TypeScript

## Getting Started

### Prerequisites
- Node.js >= 20.11.0
- npm or yarn
- Expo CLI
- iOS Simulator (for macOS) or Android Emulator

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start the development server:
\`\`\`bash
npm start
\`\`\`

3. Run on your preferred platform:
\`\`\`bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
\`\`\`

## Project Structure

\`\`\`
poopchecker/
├── app/                      # Expo Router app directory
│   ├── (tabs)/              # Tab navigation screens
│   │   ├── index.tsx        # Dashboard/Home
│   │   ├── record.tsx       # Record poop
│   │   ├── analysis.tsx     # Analysis & reports
│   │   └── profile.tsx      # User profile
│   ├── auth/                # Authentication screens
│   │   ├── sign-in.tsx
│   │   └── sign-up.tsx
│   ├── _layout.tsx          # Root layout
│   └── index.tsx            # Entry screen
├── components/              # Reusable components
│   ├── ui/                  # UI components
│   ├── calendar/            # Calendar components
│   ├── poop/                # Poop-related components
│   └── charts/              # Chart components
├── lib/                     # Libraries and utilities
│   ├── database/            # SQLite database
│   ├── i18n/               # Localization
│   │   └── locales/        # Translation files
│   ├── types/              # TypeScript types
│   ├── constants/          # Constants (Bristol Scale, etc.)
│   └── utils/              # Utility functions
├── assets/                  # Static assets
│   ├── fonts/
│   └── images/
├── global.css              # Global styles
├── tailwind.config.js      # Tailwind configuration
├── babel.config.js         # Babel configuration
├── app.json                # Expo configuration
└── tsconfig.json           # TypeScript configuration
\`\`\`

## Key Features Implementation

### Bristol Stool Scale
The app uses the Bristol Stool Scale (Types 1-7) to help users categorize their bowel movements:
- Type 1-2: Constipation
- Type 3-5: Normal
- Type 6-7: Diarrhea

### Database Schema
- **users**: User accounts
- **poop_records**: Bowel movement records
- **daily_tracking**: Daily health tracking (sex drive, mood, etc.)

### Localization
Supported languages:
- English (EN)
- 简体中文 (ZH)
- Tiếng Việt (VI)
- 日本語 (JA)
- 한국어 (KO)
- ภาษาไทย (TH)

## Future Roadmap
- [ ] Apple Health (HealthKit) integration
- [ ] Premium subscription features
- [ ] Advanced analytics with AI insights
- [ ] PDF report export
- [ ] Reminder system
- [ ] Diet & hydration correlation
- [ ] Android Health Connect support

## Privacy & Security
- All data stored locally on device
- No cloud sync (optional in premium)
- No third-party data sharing
- GDPR compliant

## License
Copyright © 2025 Vibe Studio. All rights reserved.

## Support
For issues and feature requests, please contact support.

---

**Today, did you GoPoop?** 💩
