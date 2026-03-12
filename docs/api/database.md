# Database API

## Overview

The database module provides all functions for interacting with the SQLite database.

**Import:**
```typescript
import {
  initDatabase,
  insertPoopRecord,
  getAllPoopRecords,
  getPoopRecordsByDateRange,
  updatePoopRecord,
  deletePoopRecord,
  insertDailyTracking,
  getDailyTracking
} from '@/lib/database';
```

## Initialization

### `initDatabase()`

Initializes the SQLite database with the required schema. Called automatically on app start.

```typescript
initDatabase(): void
```

**Example:**
```typescript
import { initDatabase } from '@/lib/database';

initDatabase(); // Creates tables and indexes
```

**Note:** This function is idempotent - safe to call multiple times.

---

## Poop Records

### `insertPoopRecord()`

Creates a new poop record in the database.

```typescript
insertPoopRecord(
  record: Omit<PoopRecord, 'id' | 'createdAt' | 'updatedAt'>
): PoopRecord
```

**Parameters:**
- `record.date` - Date in YYYY-MM-DD format (required)
- `record.time` - Time in HH:MM:SS format (required)
- `record.bristolType` - Bristol type 1-7 (required)
- `record.color` - Color value (required)
- `record.amount` - Amount 1-5 (optional)
- `record.feeling` - Feeling type (required)
- `record.notes` - User notes (optional)

**Returns:** Complete `PoopRecord` with generated `id`, `createdAt`, and `updatedAt`

**Throws:**
- `Error` if required fields are missing
- `Error` if Bristol type is not between 1-7

**Example:**
```typescript
const record = insertPoopRecord({
  date: '2025-01-15',
  time: '08:30:00',
  bristolType: 4,
  color: 'brown',
  amount: 3,
  feeling: 'easy',
  notes: 'Normal morning routine'
});

console.log(record.id); // poop_1737017400000_abc123
```

---

### `getAllPoopRecords()`

Retrieves all poop records, ordered by date and time (newest first).

```typescript
getAllPoopRecords(limit?: number): PoopRecord[]
```

**Parameters:**
- `limit` - Maximum number of records to return (default: 100)

**Returns:** Array of `PoopRecord` objects

**Example:**
```typescript
const recent = getAllPoopRecords(10);
console.log(`Found ${recent.length} records`);

recent.forEach(record => {
  console.log(`${record.date} ${record.time} - Type ${record.bristolType}`);
});
```

---

### `getPoopRecordsByDateRange()`

Retrieves poop records within a specific date range.

```typescript
getPoopRecordsByDateRange(
  startDate: string,
  endDate: string
): PoopRecord[]
```

**Parameters:**
- `startDate` - Start date in YYYY-MM-DD format
- `endDate` - End date in YYYY-MM-DD format

**Returns:** Array of `PoopRecord` objects within the range

**Throws:**
- `Error` if start date or end date is missing

**Example:**
```typescript
const weekRecords = getPoopRecordsByDateRange(
  '2025-01-08',
  '2025-01-15'
);

console.log(`This week: ${weekRecords.length} records`);
```

---

### `updatePoopRecord()`

Updates an existing poop record. Only provided fields are updated.

```typescript
updatePoopRecord(
  id: string,
  updates: Partial<PoopRecord>
): void
```

**Parameters:**
- `id` - Record ID to update
- `updates` - Object with fields to update (partial)

**Throws:**
- `Error` if ID is missing
- `Error` if Bristol type is not between 1-7
- `Error` if record not found

**Example:**
```typescript
// Update just the notes
updatePoopRecord('poop_1737017400000_abc123', {
  notes: 'Updated notes'
});

// Update multiple fields
updatePoopRecord('poop_1737017400000_abc123', {
  bristolType: 5,
  color: 'yellow',
  feeling: 'urgent'
});
```

**Note:** `updatedAt` is automatically set to current timestamp.

---

### `deletePoopRecord()`

Permanently deletes a poop record.

```typescript
deletePoopRecord(id: string): void
```

**Parameters:**
- `id` - Record ID to delete

**Throws:**
- `Error` if ID is missing
- `Error` if record not found

**Example:**
```typescript
deletePoopRecord('poop_1737017400000_abc123');
```

**Warning:** This operation cannot be undone!

---

## Daily Tracking

### `insertDailyTracking()`

Creates or replaces daily tracking data for a specific date.

```typescript
insertDailyTracking(
  tracking: Omit<DailyTracking, 'id' | 'createdAt' | 'updatedAt'>
): DailyTracking
```

**Parameters:**
- `tracking.date` - Date in YYYY-MM-DD format
- `tracking.sexType` - Sex type ('protected', 'unprotected', 'none')
- `tracking.sexDrive` - Sex drive level ('none', 'low', 'high')
- `tracking.masturbation` - Masturbation ('yes', 'no')
- `tracking.mood` - Array of mood types

**Returns:** Complete `DailyTracking` with generated ID

**Example:**
```typescript
const tracking = insertDailyTracking({
  date: '2025-01-15',
  sexType: 'none',
  sexDrive: 'low',
  masturbation: 'no',
  mood: ['happy', 'energetic']
});
```

**Note:** Uses `INSERT OR REPLACE` - will overwrite existing data for the same date.

---

### `getDailyTracking()`

Retrieves daily tracking data for a specific date.

```typescript
getDailyTracking(date: string): DailyTracking | null
```

**Parameters:**
- `date` - Date in YYYY-MM-DD format

**Returns:** `DailyTracking` object or `null` if not found

**Example:**
```typescript
const today = getDailyTracking('2025-01-15');

if (today) {
  console.log(`Mood: ${today.mood.join(', ')}`);
} else {
  console.log('No tracking data for this date');
}
```

---

## Best Practices

### Error Handling

Always wrap database calls in try-catch:

```typescript
try {
  const record = insertPoopRecord(data);
  console.log('Success:', record.id);
} catch (error) {
  if (error instanceof Error) {
    Alert.alert('Error', error.message);
  }
}
```

### Validation

Validate data before calling database functions:

```typescript
if (!date || !time || !bristolType) {
  Alert.alert('Error', 'Please fill all required fields');
  return;
}

if (bristolType < 1 || bristolType > 7) {
  Alert.alert('Error', 'Invalid Bristol type');
  return;
}

insertPoopRecord({ date, time, bristolType, /* ... */ });
```

### Performance

Use limits when querying large datasets:

```typescript
// Good - limit to recent records
const recent = getAllPoopRecords(50);

// Avoid - could be slow with thousands of records
const all = getAllPoopRecords(999999);
```

### Date Formats

Always use ISO date formats:

```typescript
// Correct
const date = new Date().toISOString().split('T')[0]; // "2025-01-15"
const time = new Date().toTimeString().split(' ')[0]; // "08:30:45"

// Wrong
const date = "01/15/2025"; // Will cause errors
const time = "8:30 AM";    // Will cause errors
```

## Database Schema

### poop_records Table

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

### daily_tracking Table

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

## Migration

When updating the database schema:

1. User data is preserved (CREATE TABLE IF NOT EXISTS)
2. New indexes are added automatically
3. No data loss on app updates

To reset the database during development:

```typescript
// Caution: Deletes all data!
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('gopoop.db');
db.execSync('DROP TABLE IF EXISTS poop_records');
db.execSync('DROP TABLE IF EXISTS daily_tracking');
initDatabase();
```
