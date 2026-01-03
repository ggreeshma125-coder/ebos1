"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { MoodLog } from '@/lib/types';
import { emotionMap } from '@/lib/types';
import { format } from 'date-fns';

type EmotionalTimelineProps = {
  moodLogs: MoodLog[];
};

export default function EmotionalTimeline({ moodLogs }: EmotionalTimelineProps) {
  const chartData = moodLogs.map(log => ({
    date: format(log.date, 'MMM d'),
    emotionValue: emotionMap[log.emotion].value,
    emotion: log.emotion,
    intensity: log.intensity,
    note: log.note
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-card border rounded-lg shadow-sm text-sm">
          <p className="label font-bold text-foreground">{`${label}`}</p>
          <p className="intro text-foreground">{`Emotion: ${payload[0].payload.emotion}`}</p>
          <p className="intro text-foreground">{`Intensity: ${payload[0].payload.intensity}`}</p>
          {payload[0].payload.note && <p className="desc text-muted-foreground mt-1">{`Note: ${payload[0].payload.note}`}</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="h-full flex flex-col min-h-[400px]">
      <CardHeader>
        <CardTitle>Emotional Timeline</CardTitle>
        <CardDescription>Your emotional patterns over time.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        {moodLogs.length > 1 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="hsl(var(--foreground))" 
                fontSize={12}
                domain={[0, 6]}
                ticks={[1, 2, 3, 4, 5]}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => Object.keys(emotionMap).find(key => emotionMap[key as keyof typeof emotionMap].value === value) || ''}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))', opacity: '0.3' }}/>
              <Line type="monotone" dataKey="emotionValue" name="Emotion" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6, strokeWidth: 2, stroke: 'hsl(var(--background))' }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-center text-muted-foreground">
            <div>
              <p>Not enough data to display timeline.</p>
              <p>Log your mood for a few days to see your patterns!</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
