"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { Plus } from "lucide-react";

import type { JournalEntry } from "@/lib/types";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { useState } from "react";

const journalEntrySchema = z.object({
  title: z.string().min(1, "Title is required.").max(100, "Title is too long."),
  content: z.string().min(1, "Content is required.").max(5000, "Content is too long."),
});

type JournalFormValues = z.infer<typeof journalEntrySchema>;

type JournalProps = {
  entries: JournalEntry[];
  addJournalEntry: (data: JournalFormValues) => void;
};

function JournalForm({ addJournalEntry, setOpen }: { addJournalEntry: (data: JournalFormValues) => void, setOpen: (open: boolean) => void }) {
  const form = useForm<JournalFormValues>({
    resolver: zodResolver(journalEntrySchema),
    defaultValues: { title: "", content: "" },
  });

  function onSubmit(data: JournalFormValues) {
    addJournalEntry(data);
    form.reset();
    setOpen(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="A title for your thoughts" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Today's Reflection</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Let your thoughts flow freely..."
                  className="min-h-[200px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter className="pt-4">
            <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={form.formState.isSubmitting}>Save Entry</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export default function Journal({ entries, addJournalEntry }: JournalProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Reflective Journal</CardTitle>
          <CardDescription>A private space for your thoughts and feelings.</CardDescription>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> New Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>New Journal Entry</DialogTitle>
            </DialogHeader>
            <JournalForm addJournalEntry={addJournalEntry} setOpen={setDialogOpen} />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[60vh]">
          <div className="space-y-4 pr-4">
            {entries.length > 0 ? (
              entries.map((entry) => (
                <Card key={entry.id} className="bg-secondary/50">
                  <CardHeader>
                    <CardTitle className="text-lg">{entry.title}</CardTitle>
                    <CardDescription>{format(entry.date, "MMMM d, yyyy 'at' h:mm a")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-wrap text-sm text-foreground/80">{entry.content}</p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="flex items-center justify-center h-[50vh] text-center text-muted-foreground">
                <div>
                  <p>Your journal is empty.</p>
                  <p>Start by writing a new entry.</p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
