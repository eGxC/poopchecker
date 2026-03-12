export type BristolType = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type PoopColor =
  | 'brown'
  | 'yellow'
  | 'green'
  | 'black'
  | 'red'
  | 'pale'
  | 'other';

export type PoopFeeling = 'easy' | 'normal' | 'painful' | 'incomplete';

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

export type SexDriveLevel = 'none' | 'low' | 'high';

export type SexType = 'protected' | 'unprotected' | 'none';

export type MasturbationType = 'yes' | 'no';

export type MoodType =
  | 'happy'
  | 'energetic'
  | 'calm'
  | 'frisky'
  | 'mood_swings'
  | 'irritated'
  | 'sad'
  | 'anxious'
  | 'depressed'
  | 'feeling_guilty'
  | 'confused';

export interface DailyTracking {
  id: string;
  date: string;
  sexType: SexType;
  sexDrive: SexDriveLevel;
  masturbation: MasturbationType;
  mood: MoodType[];
  createdAt: string;
  updatedAt: string;
}

export interface PoopAnalysis {
  totalRecords: number;
  averageInterval: number;
  bristolDistribution: Record<BristolType, number>;
  colorDistribution: Record<PoopColor, number>;
  feelingDistribution: Record<PoopFeeling, number>;
  constipationTendency: boolean;
  diarrheaTendency: boolean;
}

export interface PoopReport {
  period: 'daily' | 'weekly' | 'monthly';
  startDate: string;
  endDate: string;
  analysis: PoopAnalysis;
  records: PoopRecord[];
}
