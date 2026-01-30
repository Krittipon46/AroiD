// This is a server-side file.
'use server';

/**
 * @fileOverview AI-powered promotion suggestion flow for restaurant owners.
 *
 * This file defines a Genkit flow that suggests targeted promotions based on
 * customer preferences and order history. It helps restaurant owners increase
 * sales and customer engagement by providing AI-driven recommendations.
 *
 * @remarks
 * - aiPromotionSuggestions - The main function to trigger the promotion suggestion flow.
 * - AIPromotionSuggestionsInput - The input type for the aiPromotionSuggestions function.
 * - AIPromotionSuggestionsOutput - The output type for the aiPromotionSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the AI promotion suggestions flow
const AIPromotionSuggestionsInputSchema = z.object({
  customerPreferences: z
    .string()
    .describe('Description of customer preferences (e.g., dietary restrictions, preferred cuisines).'),
  orderHistory: z.string().describe('Summary of the customer order history.'),
  restaurantMenu: z.string().describe('Description of the restaurant menu.'),
  currentPromotions: z.string().describe('Details of current promotions, if any.'),
});
export type AIPromotionSuggestionsInput = z.infer<typeof AIPromotionSuggestionsInputSchema>;

// Output schema for the AI promotion suggestions flow
const AIPromotionSuggestionsOutputSchema = z.object({
  suggestedPromotions: z
    .string()
    .describe('AI-generated suggestions for targeted promotions, including combinations of restaurants, dishes, and promotions.'),
});
export type AIPromotionSuggestionsOutput = z.infer<typeof AIPromotionSuggestionsOutputSchema>;

// Exported function to trigger the AI promotion suggestions flow
export async function aiPromotionSuggestions(
  input: AIPromotionSuggestionsInput
): Promise<AIPromotionSuggestionsOutput> {
  return aiPromotionSuggestionsFlow(input);
}

// Define the prompt for generating promotion suggestions
const promotionSuggestionsPrompt = ai.definePrompt({
  name: 'promotionSuggestionsPrompt',
  input: {schema: AIPromotionSuggestionsInputSchema},
  output: {schema: AIPromotionSuggestionsOutputSchema},
  prompt: `You are an AI assistant helping restaurant owners create targeted promotions.

  Consider the following customer preferences, order history, restaurant menu, and current promotions to generate promotion suggestions.

  Customer Preferences: {{{customerPreferences}}}
  Order History: {{{orderHistory}}}
  Restaurant Menu: {{{restaurantMenu}}}
  Current Promotions: {{{currentPromotions}}}

  Based on this information, suggest targeted promotions that would encourage users to increase the value and frequency of their orders. Suggest combinations of restaurants, dishes and promotions which could work well together.
  `,
});

// Define the Genkit flow for generating promotion suggestions
const aiPromotionSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiPromotionSuggestionsFlow',
    inputSchema: AIPromotionSuggestionsInputSchema,
    outputSchema: AIPromotionSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await promotionSuggestionsPrompt(input);
    return output!;
  }
);
