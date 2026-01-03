"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { MoodLog, JournalEntry } from "@/lib/types";
import { getInsightsAction } from "@/app/actions";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PersonalizedInsightsProps = {
  moodLogs: MoodLog[];
  journalEntries: JournalEntry[];
};

const insightsSchema = z.object({
  query: z.string().min(10, "Please describe what you'd like insights on in at least 10 characters."),
});

type InsightsFormValues = z.infer<typeof insightsSchema>;

export default function PersonalizedInsights({ moodLogs, journalEntries }: PersonalizedInsightsProps) {
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsightsFormValues>({
    resolver: zodResolver(insightsSchema),
  });

  const onSubmit = async (data: InsightsFormValues) => {
    setIsLoading(true);
    setInsights(null);

    const emotionalData = JSON.stringify({
      moods: moodLogs,
      journal: journalEntries,
    }, null, 2);

    const result = await getInsightsAction(emotionalData, data.query);
    
    setIsLoading(false);
    if (result.error) {
        toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: result.error,
        });
    } else if (result.insights) {
        setInsights(result.insights);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Personalized Insights</CardTitle>
          <CardDescription>
            Use AI to uncover patterns and gain deeper understanding of your emotional landscape.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="query"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Question</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'What triggers my sad moods?' or 'Are my weekends happier than weekdays?'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Insights
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle>AI-Generated Analysis</CardTitle>
          <CardDescription>Here's what the AI found based on your data and query.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-muted-foreground pt-10">
              <Loader2 className="w-8 h-8 animate-spin mb-4" />
              <p>Analyzing your emotional patterns...</p>
            </div>
          )}
          {insights && (
             <div className="text-sm text-foreground space-y-4 whitespace-pre-wrap">{insights}</div>
          )}
          {!isLoading && !insights && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground pt-10">
              <p>Your insights will appear here once generated.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
