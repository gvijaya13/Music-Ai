'use server';
/**
 * @fileOverview Generates a music-powered light show synchronized with the music's rhythm.
 *
 * - generateMusicPoweredLightShow - A function that generates a music-powered light show.
 * - MusicPoweredLightShowInput - The input type for the generateMusicPoweredLightShow function.
 * - MusicPoweredLightShowOutput - The return type for the generateMusicPoweredLightShow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MusicPoweredLightShowInputSchema = z.object({
  musicAnalysis: z
    .string()
    .describe("Analysis of the music's rhythm, tempo, and beats."),
});
export type MusicPoweredLightShowInput = z.infer<
  typeof MusicPoweredLightShowInputSchema
>;

const MusicPoweredLightShowOutputSchema = z.object({
  lightShowData: z.string().describe(
    'Data representing the light show, which can be used to control smart lights or on-screen displays.'
  ),
});
export type MusicPoweredLightShowOutput = z.infer<
  typeof MusicPoweredLightShowOutputSchema
>;

export async function generateMusicPoweredLightShow(
  input: MusicPoweredLightShowInput
): Promise<MusicPoweredLightShowOutput> {
  return generateMusicPoweredLightShowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'musicPoweredLightShowPrompt',
  input: {schema: MusicPoweredLightShowInputSchema},
  output: {schema: MusicPoweredLightShowOutputSchema},
  prompt: `You are an AI that generates light show data based on music analysis.

Analyze the provided music analysis and create a light show data string that synchronizes with the music's rhythm, tempo, and beats.

Music Analysis: {{{musicAnalysis}}}

Output light show data:`,
});

const generateMusicPoweredLightShowFlow = ai.defineFlow(
  {
    name: 'generateMusicPoweredLightShowFlow',
    inputSchema: MusicPoweredLightShowInputSchema,
    outputSchema: MusicPoweredLightShowOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
