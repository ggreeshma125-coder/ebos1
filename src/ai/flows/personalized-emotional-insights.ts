'use server';

/**
 * @fileOverview A flow for providing personalized emotional insights based on user's tracked data.
 *
 * - getPersonalizedInsights - A function that generates personalized insights based on emotional data.
 * - PersonalizedInsightsInput - The input type for the getPersonalizedInsights function.
 * - PersonalizedInsightsOutput - The return type for the getPersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedInsightsInputSchema = z.object({
  emotionalData: z.string().describe('The emotional data of the user in JSON format.'),
  userQuery: z
    .string()
    .describe(
      'A specific question or area of focus from the user regarding their emotional data.'
    ),
});
export type PersonalizedInsightsInput = z.infer<typeof PersonalizedInsightsInputSchema>;

const PersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights based on the emotional data.'),
});
export type PersonalizedInsightsOutput = z.infer<typeof PersonalizedInsightsOutputSchema>;

export async function getPersonalizedInsights(
  input: PersonalizedInsightsInput
): Promise<PersonalizedInsightsOutput> {
  return personalizedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedInsightsPrompt',
  input: {schema: PersonalizedInsightsInputSchema},
  output: {schema: PersonalizedInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized insights based on a user's emotional data.

  The user has provided their emotional data in JSON format, which includes mood check-ins, journal entries, and other relevant information.

  Your goal is to analyze this data and provide insights that help the user understand their emotional patterns and triggers.

  The user has the following query regarding their emotional data: {{{userQuery}}}

  Emotional Data: {{{emotionalData}}}

  Based on the emotional data and the user's query, provide personalized insights in a clear and concise manner.
  Focus on identifying key patterns, triggers, and trends that are relevant to the user's query.
  Provide actionable advice and recommendations that the user can use to improve their emotional well-being.
  Response should be in markdown format.
  `,
});

const personalizedInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedInsightsFlow',
    inputSchema: PersonalizedInsightsInputSchema,
    outputSchema: PersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
