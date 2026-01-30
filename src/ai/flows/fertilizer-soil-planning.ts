'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing fertilizer and soil planning recommendations to farmers.
 *
 * The flow takes into account soil type, crop selected, and soil report data to recommend optimal fertilizer types, schedules, and dosages, including NPK calculations and cost-saving options.
 *
 * @module src/ai/flows/fertilizer-soil-planning
 *
 * @interface FertilizerSoilPlanningInput - Defines the input schema for the fertilizer and soil planning flow.
 * @interface FertilizerSoilPlanningOutput - Defines the output schema for the fertilizer and soil planning flow.
 * @function fertilizerSoilPlanning - The main function that triggers the fertilizer and soil planning flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FertilizerSoilPlanningInputSchema = z.object({
  soilType: z.string().describe('The type of soil on the farm.'),
  cropSelected: z.string().describe('The crop that the farmer has selected to grow.'),
  soilReport: z
    .string()
    .describe(
      'The soil report data, including NPK values and other relevant information.'
    ),
});
export type FertilizerSoilPlanningInput = z.infer<typeof FertilizerSoilPlanningInputSchema>;

const FertilizerSoilPlanningOutputSchema = z.object({
  fertilizerRecommendations: z
    .string()
    .describe(
      'Recommendations for optimal fertilizer types, schedules, and dosages.'
    ),
  npkCalculations: z.string().describe('NPK calculations based on the soil report.'),
  costSavingOptions: z
    .string()
    .describe('Cost-saving options for fertilizer application.'),
});
export type FertilizerSoilPlanningOutput = z.infer<typeof FertilizerSoilPlanningOutputSchema>;

export async function fertilizerSoilPlanning(
  input: FertilizerSoilPlanningInput
): Promise<FertilizerSoilPlanningOutput> {
  return fertilizerSoilPlanningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fertilizerSoilPlanningPrompt',
  input: {schema: FertilizerSoilPlanningInputSchema},
  output: {schema: FertilizerSoilPlanningOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the farmer's soil type, crop selection, and soil report, provide recommendations for optimal fertilizer types, schedules, and dosages, including NPK calculations and cost-saving options.

Soil Type: {{{soilType}}}
Crop Selected: {{{cropSelected}}}
Soil Report: {{{soilReport}}}`,
});

const fertilizerSoilPlanningFlow = ai.defineFlow(
  {
    name: 'fertilizerSoilPlanningFlow',
    inputSchema: FertilizerSoilPlanningInputSchema,
    outputSchema: FertilizerSoilPlanningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
