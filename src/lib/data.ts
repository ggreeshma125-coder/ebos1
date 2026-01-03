import type { MoodLog, JournalEntry } from '@/lib/types';

export const initialMoods: Omit<MoodLog, 'date'> & { date: string }[] = [
  { id: '1', date: '2024-07-21T12:00:00.000Z', emotion: 'Joy', intensity: 4, note: 'Had a great morning walk.' },
  { id: '2', date: '2024-07-22T12:00:00.000Z', emotion: 'Neutral', intensity: 3, note: 'A regular workday.' },
  { id: '3', date: '2024-07-23T12:00:00.000Z', emotion: 'Sadness', intensity: 2, note: 'Missing my family.' },
  { id: '4', date: '2024-07-24T12:00:00.000Z', emotion: 'Excitement', intensity: 5, note: 'Starting a new project!' },
];

export const initialJournalEntries: Omit<JournalEntry, 'date'> & { date: string }[] = [
  { id: '1', date: '2024-07-23T12:00:00.000Z', title: 'Feeling a bit down', content: 'Today felt a little heavy. I think I\'\'\'m just homesick. It comes in waves. Writing it down helps to acknowledge it.' },
  { id: '2', date: '2024-07-24T12:00:00.000Z', title: 'New Beginnings', content: 'Kicking off the new project at work has me buzzing with ideas. I feel a surge of creative energy and optimism. I want to channel this into something amazing.' },
];
