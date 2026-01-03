"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { emotionMap, type Emotion } from "@/lib/types";

import { Button } from "@/components/ui/button";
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
import { Slider } from "@/components/ui/slider";
import { Smile } from "lucide-react";
import { ToastAction } from "@/components/ui/toast";

const moodCheckInSchema = z.object({
  emotion: z.custom<Emotion>(
    (val) => {
      return typeof val === "string" && Object.keys(emotionMap).includes(val);
    },
    {
      message: "Please select an emotion.",
    }
  ),
  intensity: z.number().min(1).max(5),
  note: z.string().max(500, "Note must be 500 characters or less.").optional(),
});

type MoodCheckInFormValues = z.infer<typeof moodCheckInSchema>;

type MoodCheckInProps = {
  addMoodLog: (data: MoodCheckInFormValues) => void;
};

export default function MoodCheckIn({ addMoodLog }: MoodCheckInProps) {
  const { toast } = useToast();
  const form = useForm<MoodCheckInFormValues>({
    resolver: zodResolver(moodCheckInSchema),
    defaultValues: {
      intensity: 3,
      note: "",
    },
  });

  function onSubmit(data: MoodCheckInFormValues) {
    addMoodLog(data);
    toast({
      title: "Mood Logged!",
      description: `You're feeling ${data.emotion}. Thanks for checking in.`,
      action: <ToastAction altText="Close"><Smile className="w-4 h-4" /></ToastAction>
    });
    form.reset({ intensity: 3, note: "", emotion: undefined });
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Daily Check-in</CardTitle>
        <CardDescription>How are you feeling right now?</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="emotion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Emotion</FormLabel>
                  <FormControl>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-2">
                      {Object.entries(emotionMap).map(([emotion, { Icon, colorClass }]) => (
                        <button
                          key={emotion}
                          type="button"
                          onClick={() => field.onChange(emotion)}
                          className={cn(
                            "flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all aspect-square",
                            field.value === emotion
                              ? "border-primary bg-accent"
                              : "border-transparent hover:bg-accent/50",
                            colorClass
                          )}
                          aria-pressed={field.value === emotion}
                        >
                          <Icon className="w-8 h-8 mb-1" />
                          <span className="text-xs text-center text-foreground">{emotion}</span>
                        </button>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="intensity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Intensity: {field.value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={1}
                      max={5}
                      step={1}
                      value={[field.value]}
                      onValueChange={(value) => field.onChange(value[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Add a note (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What's on your mind? Any triggers or thoughts?"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting || !form.formState.isValid}>Log Mood</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
