# GoPoop Documentation

> A beautiful, privacy-first Bristol Stool Scale tracker built with React Native and Expo

## What is GoPoop?

GoPoop is a mobile application that helps you track and analyze your bowel movements using the Bristol Stool Scale. All data is stored locally on your device using SQLite, ensuring complete privacy.

## Key Features

- 📊 **Bristol Stool Scale Tracking** - Track types 1-7 with detailed descriptions
- 🎨 **Color & Feeling Recording** - Document color and sensation
- 💩 **Amount Scale** - Record volume from 1-5
- 📅 **Calendar View** - Visual tracking with calendar interface
- 📈 **Analytics** - Distribution charts and insights
- 🔒 **Privacy First** - All data stored locally, no cloud sync
- 🌍 **Multi-language** - Supports 6 languages (EN, ZH, VI, JA, KO, TH)
- 📱 **Cross-platform** - iOS and Android support

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Technology Stack

- **Frontend**: React Native with Expo
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Database**: Expo SQLite
- **Navigation**: Expo Router
- **Localization**: i18n-js
- **Language**: TypeScript

## Documentation Structure

- [Getting Started](getting-started.md) - Installation and setup
- [Architecture](architecture.md) - System design and structure
- [API Reference](api/README.md) - Database and function references
- [Features](features/README.md) - Detailed feature documentation
- [Deployment](deployment.md) - Build and deployment guide

## Screenshots

<div style="display: flex; gap: 10px; flex-wrap: wrap;">
  <img src="_media/dashboard.png" alt="Dashboard" width="200" />
  <img src="_media/record.png" alt="Record Screen" width="200" />
  <img src="_media/analysis.png" alt="Analysis" width="200" />
</div>

## About Bristol Stool Scale

The Bristol Stool Scale is a medical aid designed to classify human feces into seven categories. It's used in both clinical and experimental settings to help evaluate the effectiveness of treatments.

**Types:**
- Type 1-2: Constipation
- Type 3-4: Normal
- Type 5-7: Diarrhea

## License

MIT License - Feel free to use for personal or commercial projects.

## Support

If you encounter any issues or have questions, please refer to the documentation or contact support.

---

**Made with 💩 and ❤️**
