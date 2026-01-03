"use client";

import { useState, useMemo } from 'react';
import type { MoodLog, JournalEntry } from '@/lib/types';
import { initialMoods, initialJournalEntries } from '@/lib/data';
import { BarChart3, BookOpen, BrainCircuit, Sparkles } from 'lucide-react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MoodCheckIn from '@/components/emotimap/MoodCheckIn';
import EmotionalTimeline from '@/components/emotimap/EmotionalTimeline';
import Journal from '@/components/emotimap/Journal';
import PersonalizedInsights from '@/components/emotimap/PersonalizedInsights';

export default function Home() {
  const parsedInitialMoods = useMemo(() => initialMoods.map(m => ({ ...m, date: new Date(m.date) })), []);
  const parsedInitialJournalEntries = useMemo(() => initialJournalEntries.map(e => ({ ...e, date: new Date(e.date) })), []);

  const [moods, setMoods] = useState<MoodLog[]>(parsedInitialMoods);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(parsedInitialJournalEntries);

  const addMoodLog = (newLog: Omit<MoodLog, 'id' | 'date'>) => {
    setMoods(prev => [...prev, { ...newLog, id: `mood-${Date.now()}`, date: new Date() }].sort((a, b) => a.date.getTime() - b.date.getTime()));
  };

  const addJournalEntry = (newEntry: Omit<JournalEntry, 'id' | 'date'>) => {
    setJournalEntries(prev => [...prev, { ...newEntry, id: `journal-${Date.now()}`, date: new Date() }].sort((a, b) => b.date.getTime() - a.date.getTime()));
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="p-4 sm:p-6 border-b">
        <div className="container mx-auto flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <h1 className="text-2xl sm:text-3xl font-bold font-headline text-foreground">
            EmotiMap
          </h1>
        </div>
      </header>
      <main className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="container mx-auto">
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-6">
              <TabsTrigger value="dashboard">
                <BarChart3 className="w-4 h-4 mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="journal">
                <BookOpen className="w-4 h-4 mr-2" />
                Journal
              </TabsTrigger>
              <TabsTrigger value="insights">
                <Sparkles className="w-4 h-4 mr-2" />
                Insights
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 animate-in fade-in-50">
                <div className="lg:col-span-2">
                  <MoodCheckIn addMoodLog={addMoodLog} />
                </div>
                <div className="lg:col-span-3">
                  <EmotionalTimeline moodLogs={moods} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="journal" className="animate-in fade-in-50">
              <Journal entries={journalEntries} addJournalEntry={addJournalEntry} />
            </TabsContent>

            <TabsContent value="insights" className="animate-in fade-in-50">
              <PersonalizedInsights moodLogs={moods} journalEntries={journalEntries} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
