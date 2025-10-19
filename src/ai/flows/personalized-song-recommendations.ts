'use server';

/**
 * @fileOverview A personalized song recommendation AI agent.
 *
 * - getPersonalizedSongRecommendations - A function that handles the song recommendation process.
 * - PersonalizedSongRecommendationsInput - The input type for the getPersonalizedSongRecommendations function.
 * - PersonalizedSongRecommendationsOutput - The return type for the getPersonalizedSongRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSongRecommendationsInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe('The user listening history of songs.'),
  preferences: z.string().describe('The user music preferences.'),
});
export type PersonalizedSongRecommendationsInput = z.infer<
  typeof PersonalizedSongRecommendationsInputSchema
>;

const PersonalizedSongRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of song recommendations based on the listening history and preferences.'),
});
export type PersonalizedSongRecommendationsOutput = z.infer<
  typeof PersonalizedSongRecommendationsOutputSchema
>;

export async function getPersonalizedSongRecommendations(
  input: PersonalizedSongRecommendationsInput
): Promise<PersonalizedSongRecommendationsOutput> {
  return personalizedSongRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSongRecommendationsPrompt',
  input: {schema: PersonalizedSongRecommendationsInputSchema},
  output: {schema: PersonalizedSongRecommendationsOutputSchema},
  prompt: `You are a music expert that provides personalized song recommendations based on listening history and preferences.

  Provide a list of songs that the user might like based on the following information.

  Listening History: {{{listeningHistory}}}
  Preferences: {{{preferences}}}
  `,
});

const personalizedSongRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedSongRecommendationsFlow',
    inputSchema: PersonalizedSongRecommendationsInputSchema,
    outputSchema: PersonalizedSongRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
