# API Reference

## Overview

GoPoop provides a simple TypeScript API for interacting with the local SQLite database and managing app data.

## Modules

- [Database API](database.md) - CRUD operations for poop records
- [Types](types.md) - TypeScript type definitions
- [Constants](constants.md) - App constants and data

## Quick Example

```typescript
import { insertPoopRecord, getAllPoopRecords } from '@/lib/database';
import { BristolType, PoopColor, PoopFeeling } from '@/lib/types';

// Create a new record
const record = insertPoopRecord({
  date: '2025-01-15',
  time: '08:30:00',
  bristolType: 4,
  color: 'brown',
  amount: 3,
  feeling: 'easy',
  notes: 'Normal morning routine'
});

// Retrieve all records
const records = getAllPoopRecords(100);
console.log(`Total records: ${records.length}`);
```

## Error Handling

All database functions may throw errors. Always wrap in try-catch:

```typescript
try {
  insertPoopRecord(record);
} catch (error) {
  console.error('Failed to save:', error);
  // Handle error
}
```

## Type Safety

All functions are fully typed with TypeScript. Use the provided types for type safety:

```typescript
import type { PoopRecord, BristolType } from '@/lib/types';

const bristolType: BristolType = 4; // Valid
const invalidType: BristolType = 8;  // TypeScript error!
```
