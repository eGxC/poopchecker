import { BristolType } from '../types';

export const BRISTOL_SCALE: Record<
  BristolType,
  {
    name: string;
    description: string;
    emoji: string;
    severity: 'severe' | 'mild' | 'normal';
  }
> = {
  1: {
    name: 'Type 1',
    description: 'Separate hard lumps, like nuts (hard to pass)',
    emoji: '🟤',
    severity: 'severe',
  },
  2: {
    name: 'Type 2',
    description: 'Sausage-shaped but lumpy',
    emoji: '🟤',
    severity: 'mild',
  },
  3: {
    name: 'Type 3',
    description: 'Like a sausage but with cracks on surface',
    emoji: '🟫',
    severity: 'normal',
  },
  4: {
    name: 'Type 4',
    description: 'Like a sausage or snake, smooth and soft',
    emoji: '🟫',
    severity: 'normal',
  },
  5: {
    name: 'Type 5',
    description: 'Soft blobs with clear-cut edges',
    emoji: '🟤',
    severity: 'normal',
  },
  6: {
    name: 'Type 6',
    description: 'Fluffy pieces with ragged edges, a mushy stool',
    emoji: '💩',
    severity: 'mild',
  },
  7: {
    name: 'Type 7',
    description: 'Watery, no solid pieces, entirely liquid',
    emoji: '💧',
    severity: 'severe',
  },
};

export const POOP_COLORS = {
  brown: { name: 'Brown', hex: '#8B4513', severity: 'normal' },
  yellow: { name: 'Yellow', hex: '#FFD700', severity: 'mild' },
  green: { name: 'Green', hex: '#228B22', severity: 'mild' },
  black: { name: 'Black', hex: '#000000', severity: 'severe' },
  red: { name: 'Red', hex: '#DC143C', severity: 'severe' },
  pale: { name: 'Pale/Clay', hex: '#D3D3D3', severity: 'severe' },
  other: { name: 'Other', hex: '#808080', severity: 'mild' },
} as const;

export const FEELINGS = {
  easy: { name: 'Easy', emoji: '😊', color: '#22C55E' },
  normal: { name: 'Normal', emoji: '😐', color: '#3B82F6' },
  painful: { name: 'Painful', emoji: '😣', color: '#EF4444' },
  incomplete: { name: 'Incomplete', emoji: '😕', color: '#F59E0B' },
} as const;
