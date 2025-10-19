'use server';
/**
 * @fileOverview AI flow for generating remixed music in different genres.
 *
 * - generateRemixedMusic - A function that generates a remixed version of a song.
 * - GenerateRemixedMusicInput - The input type for the generateRemixedMusic function.
 * - GenerateRemixedMusicOutput - The return type for the generateRemixedMusic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRemixedMusicInputSchema = z.object({
  songDataUri: z
    .string()
    .describe(
      "A song file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  genre: z.string().describe('The desired genre for the remixed song.'),
});
export type GenerateRemixedMusicInput = z.infer<typeof GenerateRemixedMusicInputSchema>;

const GenerateRemixedMusicOutputSchema = z.object({
  remixedSongDataUri: z
    .string()
    .describe(
      'The remixed song as a data URI in base64 format.'
    ),
});
export type GenerateRemixedMusicOutput = z.infer<typeof GenerateRemixedMusicOutputSchema>;

export async function generateRemixedMusic(input: GenerateRemixedMusicInput): Promise<GenerateRemixedMusicOutput> {
  return generateRemixedMusicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRemixedMusicPrompt',
  input: {schema: GenerateRemixedMusicInputSchema},
  output: {schema: GenerateRemixedMusicOutputSchema},
  prompt: `You are a professional music remixer. Take the song provided and remix it into the specified genre.

Original Song: {{media url=songDataUri}}
Genre: {{{genre}}}

Return the remixed song as a base64 encoded data URI.
`,
});

const generateRemixedMusicFlow = ai.defineFlow(
  {
    name: 'generateRemixedMusicFlow',
    inputSchema: GenerateRemixedMusicInputSchema,
    outputSchema: GenerateRemixedMusicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
