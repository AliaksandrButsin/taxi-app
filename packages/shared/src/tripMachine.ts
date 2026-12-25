import type { TripStatus } from './types';

const ORDER: TripStatus[] = [
  'idle',
  'matching',
  'assigned',
  'arriving',
  'arrived',
  'in_progress',
  'completed',
];

export function canTransition(from: TripStatus, to: TripStatus): boolean {
  if (to === 'cancelled') {
    return from !== 'completed' && from !== 'cancelled' && from !== 'idle';
  }
  if (from === 'cancelled' || from === 'completed') return false;
  const i = ORDER.indexOf(from);
  const j = ORDER.indexOf(to);
  return i >= 0 && j === i + 1;
}

export function nextPassengerStatus(status: TripStatus): TripStatus | null {
  if (status === 'matching') return 'assigned';
  if (status === 'assigned') return 'arriving';
  if (status === 'arriving') return 'arrived';
  if (status === 'arrived') return 'in_progress';
  if (status === 'in_progress') return 'completed';
  return null;
}

export function nextDriverStatus(status: TripStatus): TripStatus | null {
  if (status === 'assigned') return 'arriving';
  if (status === 'arriving') return 'arrived';
  if (status === 'arrived') return 'in_progress';
  if (status === 'in_progress') return 'completed';
  return null;
}
