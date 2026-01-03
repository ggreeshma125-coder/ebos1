'use server';

import { getPersonalizedInsights } from '@/ai/flows/personalized-emotional-insights';

export async function getInsightsAction(emotionalData: string, userQuery: string) {
  try {
    const result = await getPersonalizedInsights({ emotionalData, userQuery });
    return { insights: result.insights };
  } catch (error) {
    console.error("Error getting insights:", error);
    return { error: "Failed to generate insights. Please try again." };
  }
}
