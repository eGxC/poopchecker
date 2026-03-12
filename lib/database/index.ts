import * as SQLite from 'expo-sqlite';
import { PoopRecord, DailyTracking } from '../types';

const db = SQLite.openDatabaseSync('gopoop.db');

export const initDatabase = async (): Promise<void> => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS poop_records (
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

      CREATE TABLE IF NOT EXISTS daily_tracking (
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

      CREATE INDEX IF NOT EXISTS idx_poop_records_date ON poop_records(date);
      CREATE INDEX IF NOT EXISTS idx_daily_tracking_date ON daily_tracking(date);
    `);
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

export const insertPoopRecord = (record: Omit<PoopRecord, 'id' | 'createdAt' | 'updatedAt'>): PoopRecord => {
  // Validate required fields
  if (!record.date || !record.time || !record.bristolType || !record.color || !record.feeling) {
    throw new Error('Missing required fields for poop record');
  }

  // Validate Bristol type range
  if (record.bristolType < 1 || record.bristolType > 7) {
    throw new Error('Bristol type must be between 1 and 7');
  }

  const id = `poop_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  const now = new Date().toISOString();

  try {
    db.runSync(
      `INSERT INTO poop_records (id, date, time, bristolType, color, amount, feeling, notes, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, record.date, record.time, record.bristolType, record.color, record.amount ?? null, record.feeling, record.notes ?? null, now, now]
    );

    return {
      id,
      date: record.date,
      time: record.time,
      bristolType: record.bristolType,
      color: record.color,
      amount: record.amount,
      feeling: record.feeling,
      notes: record.notes,
      createdAt: now,
      updatedAt: now
    };
  } catch (error) {
    console.error('Database error inserting poop record:', error);
    throw new Error('Failed to save poop record');
  }
};

export const getAllPoopRecords = (limit = 100): PoopRecord[] => {
  try {
    const rows = db.getAllSync<PoopRecord>(
      `SELECT * FROM poop_records ORDER BY date DESC, time DESC LIMIT ?`,
      [limit]
    );
    return rows;
  } catch (error) {
    console.error('Database error getting poop records:', error);
    return [];
  }
};

export const getPoopRecordsByDateRange = (
  startDate: string,
  endDate: string
): PoopRecord[] => {
  if (!startDate || !endDate) {
    throw new Error('Start date and end date are required');
  }

  try {
    const rows = db.getAllSync<PoopRecord>(
      `SELECT * FROM poop_records WHERE date BETWEEN ? AND ? ORDER BY date DESC, time DESC`,
      [startDate, endDate]
    );
    return rows;
  } catch (error) {
    console.error('Database error getting poop records by date range:', error);
    return [];
  }
};

export const updatePoopRecord = (id: string, updates: Partial<PoopRecord>): void => {
  if (!id) {
    throw new Error('Record ID is required');
  }

  const now = new Date().toISOString();
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  // Build dynamic update query with only provided fields
  if (updates.date !== undefined) {
    fields.push('date = ?');
    values.push(updates.date);
  }
  if (updates.time !== undefined) {
    fields.push('time = ?');
    values.push(updates.time);
  }
  if (updates.bristolType !== undefined) {
    if (updates.bristolType < 1 || updates.bristolType > 7) {
      throw new Error('Bristol type must be between 1 and 7');
    }
    fields.push('bristolType = ?');
    values.push(updates.bristolType);
  }
  if (updates.color !== undefined) {
    fields.push('color = ?');
    values.push(updates.color);
  }
  if (updates.amount !== undefined) {
    fields.push('amount = ?');
    values.push(updates.amount);
  }
  if (updates.feeling !== undefined) {
    fields.push('feeling = ?');
    values.push(updates.feeling);
  }
  if (updates.notes !== undefined) {
    fields.push('notes = ?');
    values.push(updates.notes);
  }

  if (fields.length === 0) {
    return; // Nothing to update
  }

  // Always update updatedAt
  fields.push('updatedAt = ?');
  values.push(now);

  // Add id as final parameter
  values.push(id);

  try {
    const sql = `UPDATE poop_records SET ${fields.join(', ')} WHERE id = ?`;
    const result = db.runSync(sql, values);

    if (result.changes === 0) {
      throw new Error('Record not found');
    }
  } catch (error) {
    console.error('Database error updating poop record:', error);
    throw new Error('Failed to update poop record');
  }
};

export const deletePoopRecord = (id: string): void => {
  if (!id) {
    throw new Error('Record ID is required');
  }

  try {
    const result = db.runSync(`DELETE FROM poop_records WHERE id = ?`, [id]);

    if (result.changes === 0) {
      throw new Error('Record not found');
    }
  } catch (error) {
    console.error('Database error deleting poop record:', error);
    throw new Error('Failed to delete poop record');
  }
};

export const insertDailyTracking = (tracking: Omit<DailyTracking, 'id' | 'createdAt' | 'updatedAt'>) => {
  const id = `track_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  const now = new Date().toISOString();
  const moodJson = JSON.stringify(tracking.mood);

  db.runSync(
    `INSERT OR REPLACE INTO daily_tracking (id, date, sexType, sexDrive, masturbation, mood, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, tracking.date, tracking.sexType, tracking.sexDrive, tracking.masturbation, moodJson, now, now]
  );

  return { id, ...tracking, createdAt: now, updatedAt: now };
};

export const getDailyTracking = (date: string): DailyTracking | null => {
  const row = db.getFirstSync<DailyTracking & { mood: string }>(
    `SELECT * FROM daily_tracking WHERE date = ?`,
    [date]
  );

  if (!row) return null;

  return {
    ...row,
    mood: JSON.parse(row.mood),
  };
};

export const clearAllData = async (): Promise<void> => {
  try {
    await db.execAsync(`
      DELETE FROM poop_records;
      DELETE FROM daily_tracking;
    `);
    console.log('[Database] All data cleared successfully');
  } catch (error) {
    console.error('Database error clearing all data:', error);
    throw new Error('Failed to clear database');
  }
};

export const database = {
  initDatabase,
  insertPoopRecord,
  getAllPoopRecords,
  getPoopRecordsByDateRange,
  updatePoopRecord,
  deletePoopRecord,
  insertDailyTracking,
  getDailyTracking,
  clearAllData,
};

export default database;
