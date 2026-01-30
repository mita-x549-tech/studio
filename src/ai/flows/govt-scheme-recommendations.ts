'use server';
/**
 * @fileOverview AI Govt Scheme Assistant.
 *
 * - govtSchemeRecommendations - A function that provides recommendations for relevant government schemes.
 * - GovtSchemeRecommendationsInput - The input type for the govtSchemeRecommendations function.
 * - GovtSchemeRecommendationsOutput - The return type for the govtSchemeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GovtSchemeRecommendationsInputSchema = z.object({
  farmerProfile: z.string().describe('The profile of the farmer including details like age, experience, crops grown etc.'),
  state: z.string().describe('The state where the farmer resides.'),
  landSize: z.string().describe('The size of the land owned by the farmer.'),
});
export type GovtSchemeRecommendationsInput = z.infer<typeof GovtSchemeRecommendationsInputSchema>;

const GovtSchemeRecommendationsOutputSchema = z.object({
  schemes: z.array(
    z.object({
      name: z.string().describe('The name of the government scheme.'),
      eligibilityCriteria: z.string().describe('The eligibility criteria for the scheme.'),
      benefits: z.string().describe('The benefits of the government scheme.'),
    })
  ).describe('An array of relevant government schemes for the farmer.'),
});
export type GovtSchemeRecommendationsOutput = z.infer<typeof GovtSchemeRecommendationsOutputSchema>;

export async function govtSchemeRecommendations(input: GovtSchemeRecommendationsInput): Promise<GovtSchemeRecommendationsOutput> {
  return govtSchemeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'govtSchemeRecommendationsPrompt',
  input: {schema: GovtSchemeRecommendationsInputSchema},
  output: {schema: GovtSchemeRecommendationsOutputSchema},
  prompt: `You are an AI assistant specialized in recommending government schemes to farmers.

  Based on the farmer's profile, state, and land size, provide a list of relevant government schemes with their eligibility criteria and benefits.

  Farmer Profile: {{{farmerProfile}}}
  State: {{{state}}}
  Land Size: {{{landSize}}}
  
  Ensure the recommendations are appropriate and advantageous for the farmer.
  `,
});

const govtSchemeRecommendationsFlow = ai.defineFlow(
  {
    name: 'govtSchemeRecommendationsFlow',
    inputSchema: GovtSchemeRecommendationsInputSchema,
    outputSchema: GovtSchemeRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
