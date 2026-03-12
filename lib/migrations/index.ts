import AsyncStorage from '@react-native-async-storage/async-storage';

const APP_VERSION_KEY = 'app_version';
const CURRENT_VERSION = '2.0.0';
const MIGRATIONS_COMPLETED_KEY = 'migrations_completed';

interface MigrationRecord {
  version: string;
  completedAt: string;
  migrations: string[];
}

/**
 * Run database and storage migrations
 * This runs once per app version upgrade, not on every launch
 */
export const runMigrations = async (): Promise<void> => {
  try {
    const lastVersion = await AsyncStorage.getItem(APP_VERSION_KEY);
    const migrationsRecord = await AsyncStorage.getItem(MIGRATIONS_COMPLETED_KEY);

    let completed: MigrationRecord;
    try {
      completed = migrationsRecord
        ? JSON.parse(migrationsRecord)
        : { version: '0.0.0', completedAt: '', migrations: [] };

      // Validate structure
      if (!completed.version || !Array.isArray(completed.migrations)) {
        throw new Error('Invalid migration record structure');
      }
    } catch (parseError) {
      console.warn('[Migration] Corrupted migration record, resetting:', parseError);
      completed = { version: '0.0.0', completedAt: '', migrations: [] };
      await AsyncStorage.removeItem(MIGRATIONS_COMPLETED_KEY);
    }

    // Migration: Remove old authentication data (v1.x -> v2.0.0)
    const migrationName = 'remove_auth_v2.0.0';
    const inProgressName = `${migrationName}_IN_PROGRESS`;

    // Check if migration is in progress or completed
    const isInProgress = completed.migrations.includes(inProgressName);
    const isCompleted = completed.migrations.includes(migrationName);

    if (isInProgress) {
      console.warn('[Migration] Detected interrupted migration, recovering...');
      // Remove in-progress marker and retry
      completed.migrations = completed.migrations.filter(m => m !== inProgressName);
    }

    if (!isCompleted) {
      console.log(`[Migration] Running: ${migrationName}`);

      // PHASE 1: Mark as in-progress first (protects against crashes)
      completed.migrations.push(inProgressName);
      await AsyncStorage.setItem(MIGRATIONS_COMPLETED_KEY, JSON.stringify(completed));

      // PHASE 2: Perform the actual migration
      const allKeys = await AsyncStorage.getAllKeys();
      const authKeys = allKeys.filter(key =>
        key === 'userId' ||
        key === 'rememberMe' ||
        key === 'userEmail' ||
        key === 'userPassword' ||
        key === 'isAuthenticated' ||
        key.startsWith('auth_') ||
        key.startsWith('user_')
      );

      if (authKeys.length > 0) {
        await AsyncStorage.multiRemove(authKeys);
        console.log(`[Migration] Removed ${authKeys.length} auth keys:`, authKeys);
      }

      // PHASE 3: Mark as complete and remove in-progress marker
      completed.migrations = completed.migrations.filter(m => m !== inProgressName);
      completed.migrations.push(migrationName);
      completed.version = CURRENT_VERSION;
      completed.completedAt = new Date().toISOString();
      await AsyncStorage.setItem(MIGRATIONS_COMPLETED_KEY, JSON.stringify(completed));

      console.log(`[Migration] Completed: ${migrationName}`);
    }

    // Update app version
    await AsyncStorage.setItem(APP_VERSION_KEY, CURRENT_VERSION);

    console.log(`[Migration] App version: ${lastVersion || 'new install'} -> ${CURRENT_VERSION}`);
  } catch (error) {
    console.error('[Migration] Error during migrations:', error);
    throw error;
  }
};

/**
 * Get current app version
 */
export const getAppVersion = async (): Promise<string> => {
  return await AsyncStorage.getItem(APP_VERSION_KEY) || '0.0.0';
};

/**
 * Get migration history
 */
export const getMigrationHistory = async (): Promise<MigrationRecord> => {
  try {
    const record = await AsyncStorage.getItem(MIGRATIONS_COMPLETED_KEY);
    if (!record) {
      return { version: '0.0.0', completedAt: '', migrations: [] };
    }

    const parsed = JSON.parse(record);

    // Validate structure
    if (!parsed.version || !Array.isArray(parsed.migrations)) {
      console.warn('[Migration] Invalid migration history structure');
      return { version: '0.0.0', completedAt: '', migrations: [] };
    }

    return parsed;
  } catch (error) {
    console.error('[Migration] Error reading migration history:', error);
    return { version: '0.0.0', completedAt: '', migrations: [] };
  }
};
