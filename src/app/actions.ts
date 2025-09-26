'use server';

import { personalizedEarbudSuggestions, PersonalizedEarbudSuggestionsInput } from '@/ai/flows/personalized-earbud-suggestions';

export async function getAiSuggestions(input: PersonalizedEarbudSuggestionsInput) {
    try {
        const result = await personalizedEarbudSuggestions(input);
        return { suggestions: result.suggestions };
    } catch (error) {
        console.error('Error fetching AI suggestions:', error);
        return { error: 'Failed to get AI suggestions. Please try again later.' };
    }
}
