// This is a server-side file.
'use server';

/**
 * @fileOverview Provides personalized earbud suggestions based on user search queries and extracted specifications.
 *
 * - personalizedEarbudSuggestions - A function that generates earbud suggestions.
 * - PersonalizedEarbudSuggestionsInput - The input type for the personalizedEarbudSuggestions function.
 * - PersonalizedEarbudSuggestionsOutput - The return type for the personalizedEarbudSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedEarbudSuggestionsInputSchema = z.object({
  searchQuery: z
    .string()
    .describe('The user search query for earbuds, e.g., \'best gaming earbuds\''),
  extractedSpecifications: z
    .string()
    .optional()
    .describe('Extracted specifications from the user query, if any.'),
  popularity: z.string().optional().describe('Popularity of earbuds'),
});
export type PersonalizedEarbudSuggestionsInput = z.infer<
  typeof PersonalizedEarbudSuggestionsInputSchema
>;

const PersonalizedEarbudSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of personalized earbud suggestions based on the user query.'),
});
export type PersonalizedEarbudSuggestionsOutput = z.infer<
  typeof PersonalizedEarbudSuggestionsOutputSchema
>;

export async function personalizedEarbudSuggestions(
  input: PersonalizedEarbudSuggestionsInput
): Promise<PersonalizedEarbudSuggestionsOutput> {
  return personalizedEarbudSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedEarbudSuggestionsPrompt',
  input: {schema: PersonalizedEarbudSuggestionsInputSchema},
  output: {schema: PersonalizedEarbudSuggestionsOutputSchema},
  prompt: `You are an AI assistant specializing in providing personalized earbud suggestions based on user search queries.

  Based on the user's search query: {{{searchQuery}}},
  any extracted specifications: {{{extractedSpecifications}}},
  and popularity: {{{popularity}}},

generate a list of earbud suggestions that are most relevant to the user's needs.

Suggestions:`,
});

const personalizedEarbudSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedEarbudSuggestionsFlow',
    inputSchema: PersonalizedEarbudSuggestionsInputSchema,
    outputSchema: PersonalizedEarbudSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
