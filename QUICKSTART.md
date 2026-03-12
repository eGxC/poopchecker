# GoPoop - Quick Start Guide

## Running the App

1. **Start the development server:**
   \`\`\`bash
   npm start
   \`\`\`

2. **Run on your device:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your physical device

## App Flow

### 1. Authentication
- Open the app → You'll see the Sign In screen
- Enter any email and password to sign up/sign in
- Data is stored locally, so you can use any credentials

### 2. Dashboard (Home)
- View calendar with date selection
- Track your daily activities
- See period phase and fertile window visualization
- Quick access to bottom navigation

### 3. Record Poop
- Tap "Record" tab at the bottom
- Select Bristol Stool Type (1-7)
- Choose color from the palette
- Indicate how you felt
- Add optional notes
- Save your record

### 4. Analysis
- View your bowel movement statistics
- See Bristol Type distribution
- Track trends over time (week/month/year)
- Review recent records

### 5. Profile
- View your account information
- Change settings (language, notifications, privacy)
- Upgrade to Premium
- Sign out

## Features Breakdown

### Bristol Stool Scale
- **Type 1**: Separate hard lumps (Constipation)
- **Type 2**: Sausage-shaped but lumpy
- **Type 3**: Like a sausage with cracks (Normal)
- **Type 4**: Smooth and soft (Ideal)
- **Type 5**: Soft blobs (Normal)
- **Type 6**: Fluffy pieces, mushy (Diarrhea tendency)
- **Type 7**: Watery, no solid pieces (Diarrhea)

### Color Indicators
- **Brown**: Normal
- **Yellow**: May indicate fat malabsorption
- **Green**: Fast transit or dietary factors
- **Black**: Could indicate bleeding (consult doctor)
- **Red**: Could indicate bleeding (consult doctor)
- **Pale/Clay**: Bile duct issue (consult doctor)

### Tracking Categories
- Sex and sex drive levels
- Mood tracking (Happy, Sad, Anxious, etc.)
- Daily health metrics

## Data Storage

All data is stored locally in SQLite database:
- **User data**: Email, premium status
- **Poop records**: Bristol type, color, feeling, notes, timestamps
- **Daily tracking**: Sex drive, mood, other metrics

## Localization

The app supports 6 languages. To change language:
1. Go to Profile tab
2. Tap "Language"
3. Select your preferred language

Supported languages:
- English (EN) - Default
- 简体中文 (ZH)
- Tiếng Việt (VI)
- 日本語 (JA)
- 한국어 (KO)
- ภาษาไทย (TH)

## Troubleshooting

### App won't start
\`\`\`bash
# Clear cache
npm start -- --clear

# Reinstall dependencies
rm -rf node_modules
npm install
\`\`\`

### Database issues
The app automatically initializes the database on first launch. If you encounter issues:
1. Uninstall the app
2. Reinstall to reset the database

### TypeScript errors
\`\`\`bash
# Check for errors
npx tsc --noEmit
\`\`\`

## Development Commands

\`\`\`bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web

# Type check
npx tsc --noEmit

# Format code (if eslint/prettier configured)
npm run lint
\`\`\`

## Next Steps

1. Test the app on physical device
2. Customize the UI colors in [tailwind.config.js](tailwind.config.js)
3. Add more tracking features
4. Implement Apple Health integration
5. Set up premium subscription
6. Add cloud sync

---

**Happy tracking! 💩**
