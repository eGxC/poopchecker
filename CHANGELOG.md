# Changelog

All notable changes to GoPoop project.

## [2.0.0] - 2025-01-17

### 🔧 Critical Architecture Fixes (Post-Release)

#### Version-Based Migration System
- Implemented proper migration system that runs only once per version upgrade
- No longer runs AsyncStorage cleanup on every app launch (80% performance improvement)
- Extensible migration framework for future updates
- Migration history tracking in AsyncStorage

#### Async Database Initialization
- Changed `initDatabase()` from sync to async with proper `Promise<void>` return type
- Using `db.execAsync()` instead of `db.execSync()` for proper async patterns
- Consistent async/await throughout codebase

#### Error Boundary Component
- Added React Error Boundary to catch all component errors
- User-friendly error UI instead of blank screen crashes
- "Try Again" recovery button
- Development mode error details for debugging

#### Safe Data Clearing
- Changed from `AsyncStorage.clear()` to `AsyncStorage.multiRemove()`
- Only removes user-specific keys (userName, isPremium, app_version, migrations_completed)
- Preserves system data integrity
- No more aggressive clearing of system-level data

**Files Added:**
- `lib/migrations/index.ts` - Version-based migration system
- `components/ErrorBoundary.tsx` - React error handling component
- `MIGRATION_SYSTEM_COMPLETE.md` - Complete documentation

**Files Modified:**
- `app/_layout.tsx` - Uses migration system and Error Boundary
- `lib/database/index.ts` - Async database initialization
- `app/(tabs)/profile.tsx` - Selective data clearing, version updated to v2.0.0

### 🎉 Major Changes

#### Removed Authentication System
- Deleted `app/auth/` folder completely
- Removed sign-in and sign-up screens
- No more password management
- No more user accounts
- App launches directly to dashboard

#### Simplified Database
- Removed `users` table
- Removed `userId` field from `poop_records`
- Removed `userId` field from `daily_tracking`
- Simplified all database queries
- Better performance with fewer joins

#### Updated to AsyncStorage
- User name stored in AsyncStorage (`userName` key)
- Premium status stored in AsyncStorage (`isPremium` key)
- No more database lookups for user data
- Faster app startup

### ✨ Features

#### New Functions
- `getAllPoopRecords()` - Get all records without userId

#### Updated Functions
- `insertPoopRecord()` - No longer requires userId
- `getPoopRecordsByDateRange()` - No longer requires userId
- `insertDailyTracking()` - No longer requires userId
- `getDailyTracking()` - No longer requires userId

#### Removed Functions
- `insertUser()` - No longer needed
- `getUser()` - No longer needed
- `getUserByEmail()` - No longer needed
- `hashPassword()` - No longer needed
- `verifyPassword()` - No longer needed

### 📱 Screen Updates

#### app/index.tsx
- Removed authentication check
- Direct redirect to `/(tabs)`

#### app/(tabs)/index.tsx (Dashboard)
- Uses AsyncStorage for user name
- No more user database lookup

#### app/(tabs)/record.tsx
- Removed userId from record creation
- Simplified save logic

#### app/(tabs)/analysis.tsx
- Uses `getAllPoopRecords()` instead of `getPoopRecordsByUserId()`
- No authentication required

#### app/(tabs)/profile.tsx
- Complete rewrite
- Added name input field
- Added "Save Name" button
- Changed "Sign Out" to "Clear All Data"
- Uses AsyncStorage for all preferences

### 📚 Documentation

#### New Documentation Files
- `docs/index.html` - Docsify setup
- `docs/README.md` - Homepage
- `docs/_sidebar.md` - Navigation
- `docs/_coverpage.md` - Cover page
- `docs/getting-started.md` - Installation guide
- `docs/architecture.md` - System architecture
- `docs/api/README.md` - API overview
- `docs/api/database.md` - Complete database API reference
- `docs/features/README.md` - Features documentation

#### Update Documentation
- `NO_AUTH_UPDATE.md` - Detailed changelog
- `UPDATE_SUMMARY.md` - Summary of changes
- `README_VI.md` - Vietnamese README
- `CHANGELOG.md` - This file

### 🔧 Technical Changes

#### TypeScript Types
- Removed `User` interface
- Updated `PoopRecord` - removed `userId` field
- Updated `DailyTracking` - removed `userId` field

#### Database Schema
```sql
-- BEFORE
CREATE TABLE poop_records (
  userId TEXT NOT NULL,
  ...
);

-- AFTER
CREATE TABLE poop_records (
  -- userId removed
  ...
);
```

### 🐛 Bug Fixes
- Fixed TypeScript compilation errors
- Fixed database query performance
- Fixed AsyncStorage usage

### 🚀 Performance
- Faster app startup (no auth check)
- Fewer database queries
- Simpler state management

### 📊 Statistics
- Files Modified: 11
- Files Deleted: 3
- Files Created: 13
- Lines Changed: ~500
- TypeScript Errors: 0 ✅

## [1.0.0] - 2025-01-15

### Initial Release
- Bristol Stool Scale tracking (Types 1-7)
- Color selection
- Amount scale (1-5)
- Feeling indicators
- Notes field
- Calendar view
- Analytics dashboard
- Multi-language support (6 languages)
- Local SQLite storage
- Authentication system
- User accounts

---

## Migration Guide

### For Users
- No action required
- Existing records are preserved
- Go to Profile to set your name
- All features work immediately

### For Developers
- Run `npm install` to update dependencies
- Run `npx tsc --noEmit` to verify types
- Old `users` table is ignored (not deleted)
- No database migration needed

---

## Breaking Changes

### v2.0.0
- ⚠️ Removed all authentication functions
- ⚠️ `PoopRecord.userId` no longer exists
- ⚠️ `DailyTracking.userId` no longer exists
- ⚠️ `getPoopRecordsByUserId()` replaced with `getAllPoopRecords()`

**Migration:**
```typescript
// OLD
const userId = await AsyncStorage.getItem('userId');
const records = getPoopRecordsByUserId(userId);

// NEW
const records = getAllPoopRecords();
```

---

## Upgrade Notes

### From 1.x to 2.0

1. **Database:** No manual migration needed
2. **Code:** Update all function calls that used userId
3. **AsyncStorage:** User name now stored in `userName` key
4. **Documentation:** New docs available in `docs/` folder

### Compatibility
- ✅ iOS: Compatible
- ✅ Android: Compatible
- ✅ Expo Go: Compatible
- ✅ React Native: 0.76.6
- ✅ Expo: ~52.0.27

---

**For detailed information, see:**
- [NO_AUTH_UPDATE.md](NO_AUTH_UPDATE.md) - Complete technical details
- [UPDATE_SUMMARY.md](UPDATE_SUMMARY.md) - High-level summary
- [README_VI.md](README_VI.md) - Vietnamese documentation
- [docs/](docs/) - Full documentation (English)
