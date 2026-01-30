'use server';

/**
 * @fileOverview Provides AI-driven recommendations on sowing, fertilizer, irrigation, and harvest care based on crop, location, weather, and stage.
 *
 * - getCropRecommendations - A function that returns crop recommendations.
 * - CropRecommendationsInput - The input type for the getCropRecommendations function.
 * - CropRecommendationsOutput - The return type for the getCropRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationsInputSchema = z.object({
  crop: z.string().describe('The type of crop.'),
  location: z.string().describe('The geographical location of the farm.'),
  weather: z.string().describe('The current weather conditions.'),
  stage: z.string().describe('The current growth stage of the crop.'),
});
export type CropRecommendationsInput = z.infer<typeof CropRecommendationsInputSchema>;

const CropRecommendationsOutputSchema = z.object({
  sowingRecommendations: z.string().describe('Recommendations for sowing the crop.'),
  fertilizerRecommendations: z.string().describe('Recommendations for fertilizer application.'),
  irrigationRecommendations: z.string().describe('Recommendations for irrigation practices.'),
  harvestCareRecommendations: z.string().describe('Recommendations for harvest care.'),
});
export type CropRecommendationsOutput = z.infer<typeof CropRecommendationsOutputSchema>;

export async function getCropRecommendations(input: CropRecommendationsInput): Promise<CropRecommendationsOutput> {
  return cropRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationsPrompt',
  input: {schema: CropRecommendationsInputSchema},
  output: {schema: CropRecommendationsOutputSchema},
  prompt: `You are an expert agricultural advisor. Provide recommendations for the following crop, location, weather, and stage:

Crop: {{{crop}}}
Location: {{{location}}}
Weather: {{{weather}}}
Stage: {{{stage}}}

Provide detailed recommendations for sowing, fertilizer, irrigation, and harvest care, tailored to the provided information. Incorporate best practices from current academic papers.

Sowing Recommendations:

Fertilizer Recommendations:

Irrigation Recommendations:

Harvest Care Recommendations:`,
});

const cropRecommendationsFlow = ai.defineFlow(
  {
    name: 'cropRecommendationsFlow',
    inputSchema: CropRecommendationsInputSchema,
    outputSchema: CropRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
