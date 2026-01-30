'use server';
/**
 * @fileOverview Generates a detailed, game-like farming roadmap.
 *
 * - generateFarmingRoadmap - A function that creates a step-by-step guide for farming.
 * - FarmingRoadmapInput - The input type for the roadmap generation.
 * - FarmingRoadmapOutput - The output type for the roadmap generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const FarmingRoadmapInputSchema = z.object({
  cropName: z.string().describe('The name of the crop to be cultivated.'),
  plotSize: z.string().describe('The size of the farming plot, e.g., "2 acres".'),
  location: z.string().describe('The district and state for farming, e.g., "Nashik, Maharashtra".'),
});
export type FarmingRoadmapInput = z.infer<typeof FarmingRoadmapInputSchema>;

const RoadmapStepSchema = z.object({
  dayStart: z.number().describe('The starting day for this phase of tasks.'),
  dayEnd: z.number().describe('The ending day for this phase of tasks.'),
  title: z.string().describe('The title for this stage of the roadmap, e.g., "Land Preparation".'),
  description: z.string().describe('A brief description of the goal for this stage.'),
  tasks: z.array(z.object({
    category: z.string().describe('The category of the task (e.g., "Fertilizer", "Irrigation", "Pest Control").'),
    action: z.string().describe('The specific action to be taken.'),
  })).describe('A list of tasks to be performed during this stage.')
});

export const FarmingRoadmapOutputSchema = z.object({
  roadmap: z.array(RoadmapStepSchema).describe('A full, step-by-step roadmap for the crop lifecycle.'),
});
export type FarmingRoadmapOutput = z.infer<typeof FarmingRoadmapOutputSchema>;

export async function generateFarmingRoadmap(input: FarmingRoadmapInput): Promise<FarmingRoadmapOutput> {
  return farmingRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'farmingRoadmapPrompt',
  input: {schema: FarmingRoadmapInputSchema},
  output: {schema: FarmingRoadmapOutputSchema},
  prompt: `You are an expert agricultural planner creating a "game-like" farming roadmap for a user.
Given the crop, plot size, and location, generate a detailed, step-by-step plan from sowing to harvest.
Group tasks into logical stages (e.g., Land Preparation, Sowing, Vegetative Growth, Flowering, Harvest).
For each stage, define a day range and provide specific, actionable tasks for categories like Fertilizer, Irrigation, Pest Control, and General Care.
The plan should be easy to follow and feel like progressing through levels of a game.

Farmer's Inputs:
- Crop: {{{cropName}}}
- Plot Size: {{{plotSize}}}
- Location: {{{location}}}

Generate the complete roadmap now.`,
});

const farmingRoadmapFlow = ai.defineFlow(
  {
    name: 'farmingRoadmapFlow',
    inputSchema: FarmingRoadmapInputSchema,
    outputSchema: FarmingRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
