# Getting Started

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (optional, but recommended)
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd poopchecker
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React Native & Expo
- NativeWind (Tailwind CSS)
- Expo SQLite
- Expo Router
- i18n-js for localization

### 3. Start Development Server

```bash
npm start
```

This will start the Expo development server.

### 4. Run on Device/Simulator

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Expo Go App:**
Scan the QR code with your camera (iOS) or Expo Go app (Android)

## Quick Start

Once the app is running:

1. **Dashboard** - View calendar and recent records
2. **Record** - Tap the record tab to log a new bowel movement
3. **Analysis** - View statistics and trends
4. **Profile** - Configure your name and settings

## Project Structure

```
poopchecker/
├── app/                    # Application screens (Expo Router)
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Dashboard with calendar
│   │   ├── record.tsx     # Record new entry
│   │   ├── analysis.tsx   # Analytics and stats
│   │   └── profile.tsx    # Settings and profile
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
├── lib/                   # Core logic and utilities
│   ├── database/          # SQLite database
│   │   └── index.ts       # Database operations
│   ├── types/             # TypeScript definitions
│   │   └── index.ts       # Type definitions
│   ├── constants/         # App constants
│   │   └── bristol.ts     # Bristol Scale data
│   └── i18n/              # Internationalization
│       ├── index.ts       # i18n setup
│       └── locales/       # Translation files
├── docs/                  # Documentation (you are here)
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## Configuration

### Tailwind CSS (NativeWind)

The project uses NativeWind for styling. Configuration is in `tailwind.config.js`:

```javascript
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './lib/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#f43f5e',
          // ... more colors
        }
      }
    }
  }
}
```

### Database

The SQLite database is automatically initialized on first launch. No manual setup required.

### Localization

Default language is English. The app will auto-detect device language and use it if available.

Supported languages:
- 🇺🇸 English (en)
- 🇨🇳 Chinese (zh)
- 🇻🇳 Vietnamese (vi)
- 🇯🇵 Japanese (ja)
- 🇰🇷 Korean (ko)
- 🇹🇭 Thai (th)

## Development

### Type Checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

### Building for Production

**iOS:**
```bash
eas build --platform ios
```

**Android:**
```bash
eas build --platform android
```

## Troubleshooting

### Metro bundler issues

```bash
npm start -- --reset-cache
```

### iOS build fails

```bash
cd ios
pod install
cd ..
npm run ios
```

### Android build fails

1. Ensure Android Studio is installed
2. Set ANDROID_HOME environment variable
3. Accept all SDK licenses: `sdkmanager --licenses`

## Next Steps

- Read [Architecture](architecture.md) to understand the app structure
- Check [API Reference](api/database.md) for database operations
- Explore [Features](features/tracking.md) for detailed feature docs
