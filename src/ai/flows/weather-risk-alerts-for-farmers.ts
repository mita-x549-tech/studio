'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing weather risk alerts to farmers.
 *
 * It includes functions for:
 * - generating weather risk alerts based on location and weather data.
 * - WeatherRiskAlertsForFarmersInput: The input type for the weather risk alerts function.
 * - WeatherRiskAlertsForFarmersOutput: The output type for the weather risk alerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WeatherRiskAlertsForFarmersInputSchema = z.object({
  location: z.string().describe('The location of the farm.'),
  crop: z.string().describe('The crop being grown.'),
});
export type WeatherRiskAlertsForFarmersInput = z.infer<typeof WeatherRiskAlertsForFarmersInputSchema>;

const WeatherRiskAlertsForFarmersOutputSchema = z.object({
  alerts: z.array(
    z.object({
      type: z.string().describe('The type of weather risk (e.g., heavy rain, frost).'),
      severity: z.string().describe('The severity of the risk (e.g., high, medium, low).'),
      message: z.string().describe('A detailed message describing the risk and recommended actions.'),
    })
  ).describe('A list of weather risk alerts for the farm.'),
});
export type WeatherRiskAlertsForFarmersOutput = z.infer<typeof WeatherRiskAlertsForFarmersOutputSchema>;

export async function weatherRiskAlertsForFarmers(input: WeatherRiskAlertsForFarmersInput): Promise<WeatherRiskAlertsForFarmersOutput> {
  return weatherRiskAlertsForFarmersFlow(input);
}

const weatherRiskAlertsForFarmersPrompt = ai.definePrompt({
  name: 'weatherRiskAlertsForFarmersPrompt',
  input: {schema: WeatherRiskAlertsForFarmersInputSchema},
  output: {schema: WeatherRiskAlertsForFarmersOutputSchema},
  prompt: `You are an AI assistant that provides weather risk alerts for farmers.

  Based on the farmer's location and crop, provide a list of potential weather risks and recommended actions.

  Location: {{{location}}}
  Crop: {{{crop}}}

  Format the output as a JSON object with an array of alerts. Each alert should include the type of weather risk, the severity, and a detailed message with recommended actions.
  `,
});

const weatherRiskAlertsForFarmersFlow = ai.defineFlow(
  {
    name: 'weatherRiskAlertsForFarmersFlow',
    inputSchema: WeatherRiskAlertsForFarmersInputSchema,
    outputSchema: WeatherRiskAlertsForFarmersOutputSchema,
  },
  async input => {
    const {output} = await weatherRiskAlertsForFarmersPrompt(input);
    return output!;
  }
);
