# Architecture

## Overview

GoPoop is built with a modern React Native stack using Expo, designed for maximum privacy and performance with local-first data storage.

## Tech Stack

### Core Technologies

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tooling
- **TypeScript** - Type-safe JavaScript
- **NativeWind** - Tailwind CSS for React Native
- **Expo Router** - File-based routing system
- **Expo SQLite** - Local database storage
- **i18n-js** - Internationalization

### Key Libraries

```json
{
  "expo": "~52.0.27",
  "react-native": "0.76.6",
  "nativewind": "^4.1.23",
  "expo-router": "~4.0.17",
  "expo-sqlite": "~15.0.4",
  "i18n-js": "^4.4.3"
}
```

## Application Architecture

### Layers

```
┌─────────────────────────────────┐
│     Presentation Layer          │
│  (React Native Components)      │
├─────────────────────────────────┤
│     Navigation Layer            │
│      (Expo Router)              │
├─────────────────────────────────┤
│     Business Logic Layer        │
│  (Database Operations)          │
├─────────────────────────────────┤
│     Data Layer                  │
│     (SQLite Database)           │
└─────────────────────────────────┘
```

## Database Schema

### Tables

#### `poop_records`

Stores all bowel movement records.

```sql
CREATE TABLE poop_records (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  bristolType INTEGER NOT NULL,
  color TEXT NOT NULL,
  amount INTEGER,
  feeling TEXT NOT NULL,
  notes TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE INDEX idx_poop_records_date ON poop_records(date);
```

**Fields:**
- `id` - Unique identifier (format: `poop_<timestamp>_<random>`)
- `date` - Date in ISO format (YYYY-MM-DD)
- `time` - Time in HH:MM:SS format
- `bristolType` - Bristol Scale type (1-7)
- `color` - Color value ('brown', 'yellow', 'green', etc.)
- `amount` - Volume scale (1-5, optional)
- `feeling` - Sensation ('easy', 'normal', 'painful', 'incomplete')
- `notes` - User notes (optional)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

#### `daily_tracking`

Stores optional daily tracking data.

```sql
CREATE TABLE daily_tracking (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  sexType TEXT NOT NULL,
  sexDrive TEXT NOT NULL,
  masturbation TEXT NOT NULL,
  mood TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  UNIQUE(date)
);

CREATE INDEX idx_daily_tracking_date ON daily_tracking(date);
```

## Navigation Flow

### File-based Routing (Expo Router)

```
app/
├── _layout.tsx              # Root layout
├── index.tsx                # Entry point → redirects to /(tabs)
└── (tabs)/                  # Tab navigation group
    ├── _layout.tsx          # Tab bar layout
    ├── index.tsx            # Dashboard (Tab 1)
    ├── record.tsx           # Record (Tab 2)
    ├── analysis.tsx         # Analysis (Tab 3)
    └── profile.tsx          # Profile (Tab 4)
```

### Navigation Stack

```
┌─────────────────┐
│   App Root      │
│   (index.tsx)   │
└────────┬────────┘
         │
    ┌────▼────────────┐
    │   Tab Navigator │
    └────┬────────────┘
         │
    ┌────▼────┬─────────┬──────────┬─────────┐
    │Dashboard│ Record  │ Analysis │ Profile │
    └─────────┴─────────┴──────────┴─────────┘
```

## State Management

### Local State (useState)

Each screen manages its own state:

```typescript
// Example: Record screen
const [bristolType, setBristolType] = useState<BristolType>(4);
const [color, setColor] = useState<PoopColor>('brown');
const [amount, setAmount] = useState<number>(3);
```

### Persistent State (AsyncStorage)

User preferences stored locally:

```typescript
// Profile data
await AsyncStorage.setItem('userName', 'John');
await AsyncStorage.setItem('isPremium', 'false');

// Retrieve
const name = await AsyncStorage.getItem('userName');
```

### Database State

All records stored in SQLite, accessed via database functions:

```typescript
import { insertPoopRecord, getAllPoopRecords } from '@/lib/database';

// Save
insertPoopRecord({ date, time, bristolType, color, amount, feeling });

// Retrieve
const records = getAllPoopRecords(100);
```

## Data Flow

### Creating a Record

```
User Input (UI)
    ↓
Form State Update
    ↓
Validation
    ↓
insertPoopRecord()
    ↓
SQLite Write
    ↓
Success Alert
    ↓
Clear Form
```

### Loading Records

```
Screen Mount
    ↓
getAllPoopRecords()
    ↓
SQLite Query
    ↓
setState(records)
    ↓
UI Render
```

## Security & Privacy

### Data Storage

- **100% Local** - All data stored on device
- **No Cloud Sync** - No external servers
- **No Analytics** - No tracking or telemetry
- **No Authentication** - No user accounts required

### Data Access

- Only the app can access its SQLite database
- AsyncStorage is sandboxed per app
- No network requests (except for documentation)

## Performance Optimizations

### Database

1. **Indexes** - Date-based indexes for fast queries
2. **Prepared Statements** - Parameterized queries prevent SQL injection
3. **Batch Operations** - Single query for updates

### UI

1. **Lazy Loading** - Load only recent records (limit 100)
2. **Memoization** - Prevent unnecessary re-renders
3. **Optimized Images** - SVG icons and emoji (no image assets)

### Bundle Size

- **NativeWind** - CSS-in-JS with tree-shaking
- **Expo Router** - Code splitting per route
- **TypeScript** - Compile-time optimizations

## Styling Architecture

### NativeWind + Tailwind CSS

All styling uses Tailwind utility classes:

```tsx
<View className="flex-1 bg-gradient-to-b from-pink-50 to-white">
  <Text className="text-3xl font-bold text-gray-800 mb-2">
    Title
  </Text>
</View>
```

### Theme Colors

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: {
        50: '#fef2f2',
        500: '#f43f5e',  // Main brand color
      }
    }
  }
}
```

## Internationalization

### i18n Structure

```typescript
// lib/i18n/index.ts
import { I18n } from 'i18n-js';
import en from './locales/en.json';
import zh from './locales/zh.json';
// ... more languages

const i18n = new I18n({ en, zh, vi, ja, ko, th });
i18n.enableFallback = true;
i18n.defaultLocale = 'en';
```

### Usage

```tsx
import i18n from '@/lib/i18n';

<Text>{i18n.t('poop.recordTitle')}</Text>
// Output: "Record Bowel Movement"
```

## Error Handling

### Database Errors

```typescript
try {
  insertPoopRecord(record);
} catch (error) {
  console.error('Database error:', error);
  Alert.alert('Error', 'Failed to save record');
}
```

### Input Validation

```typescript
if (!record.date || !record.time || !record.bristolType) {
  throw new Error('Missing required fields');
}

if (record.bristolType < 1 || record.bristolType > 7) {
  throw new Error('Bristol type must be between 1 and 7');
}
```

## Future Architecture Considerations

### Potential Enhancements

1. **Cloud Backup** (optional)
   - End-to-end encrypted backup
   - User-controlled sync

2. **State Management Library**
   - Consider Zustand or Redux if app grows

3. **Offline-first Sync**
   - If cloud features added, implement sync queue

4. **Performance Monitoring**
   - Sentry or similar for production

## Design Patterns

### Repository Pattern

Database operations abstracted into functions:

```typescript
// lib/database/index.ts
export const insertPoopRecord = (record) => { /* ... */ };
export const getAllPoopRecords = (limit) => { /* ... */ };
export const updatePoopRecord = (id, updates) => { /* ... */ };
export const deletePoopRecord = (id) => { /* ... */ };
```

### Component Composition

Screens composed of reusable patterns:

```tsx
<ScrollView>
  <View>
    <Text>Title</Text>
    <TouchableOpacity onPress={handleAction}>
      <Text>Action</Text>
    </TouchableOpacity>
  </View>
</ScrollView>
```

### Type Safety

Full TypeScript coverage:

```typescript
export type BristolType = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type PoopColor = 'brown' | 'yellow' | 'green' | 'black' | 'red' | 'pale' | 'other';

export interface PoopRecord {
  id: string;
  date: string;
  time: string;
  bristolType: BristolType;
  color: PoopColor;
  amount?: number;
  feeling: PoopFeeling;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```
