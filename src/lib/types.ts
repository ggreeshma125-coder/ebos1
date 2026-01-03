import { Laugh, Sparkles, Meh, Frown, Angry, type LucideIcon } from 'lucide-react';

export type Emotion = 'Joy' | 'Sadness' | 'Anger' | 'Neutral' | 'Excitement';

export const emotionMap: Record<
  Emotion,
  {
    Icon: LucideIcon;
    colorClass: string;
    chartColorVar: string;
    value: number;
  }
> = {
  Joy: { Icon: Laugh, colorClass: 'text-chart-4', chartColorVar: 'hsl(var(--chart-4))', value: 5 },
  Excitement: { Icon: Sparkles, colorClass: 'text-chart-5', chartColorVar: 'hsl(var(--chart-5))', value: 4 },
  Neutral: { Icon: Meh, colorClass: 'text-chart-2', chartColorVar: 'hsl(var(--chart-2))', value: 3 },
  Sadness: { Icon: Frown, colorClass: 'text-chart-1', chartColorVar: 'hsl(var(--chart-1))', value: 2 },
  Anger: { Icon: Angry, colorClass: 'text-destructive', chartColorVar: 'hsl(var(--destructive))', value: 1 },
};

export type MoodLog = {
  id: string;
  date: Date;
  emotion: Emotion;
  intensity: number;
  note?: string;
};

export type JournalEntry = {
  id: string;
  date: Date;
  title: string;
  content: string;
};
