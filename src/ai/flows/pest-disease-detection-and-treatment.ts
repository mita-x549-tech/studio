'use server';
/**
 * @fileOverview Detects crop diseases from uploaded photos and suggests treatment and prevention measures.
 *
 * - detectPestDiseaseAndTreatment - A function that handles the pest and disease detection and treatment process.
 * - DetectPestDiseaseAndTreatmentInput - The input type for the detectPestDiseaseAndTreatment function.
 * - DetectPestDiseaseAndTreatmentOutput - The return type for the detectPestDiseaseAndTreatment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectPestDiseaseAndTreatmentInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectPestDiseaseAndTreatmentInput = z.infer<typeof DetectPestDiseaseAndTreatmentInputSchema>;

const DetectPestDiseaseAndTreatmentOutputSchema = z.object({
  identification: z.object({
    disease: z.string().describe('The identified disease or pest.'),
    confidence: z.number().describe('The confidence level of the identification (0-1).'),
  }),
  treatment: z.object({
    treatmentMeasures: z.string().describe('The suggested treatment measures for the identified pest or disease.'),
    preventionMeasures: z.string().describe('The suggested prevention measures for the identified pest or disease.'),
  }),
});
export type DetectPestDiseaseAndTreatmentOutput = z.infer<typeof DetectPestDiseaseAndTreatmentOutputSchema>;

export async function detectPestDiseaseAndTreatment(input: DetectPestDiseaseAndTreatmentInput): Promise<DetectPestDiseaseAndTreatmentOutput> {
  return detectPestDiseaseAndTreatmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPestDiseaseAndTreatmentPrompt',
  input: {schema: DetectPestDiseaseAndTreatmentInputSchema},
  output: {schema: DetectPestDiseaseAndTreatmentOutputSchema},
  prompt: `You are an expert in identifying crop diseases and pests. Given a photo of a crop, identify any potential diseases or pests and suggest treatment and prevention measures.

  Analyze the following image:
  {{media url=photoDataUri}}

  Respond in the following format:
  {
    "identification": {
      "disease": "The identified disease or pest",
      "confidence": "The confidence level of the identification (0-1)",
    },
    "treatment": {
      "treatmentMeasures": "The suggested treatment measures for the identified pest or disease",
      "preventionMeasures": "The suggested prevention measures for the identified pest or disease",
    }
  }
  `,
});

const detectPestDiseaseAndTreatmentFlow = ai.defineFlow(
  {
    name: 'detectPestDiseaseAndTreatmentFlow',
    inputSchema: DetectPestDiseaseAndTreatmentInputSchema,
    outputSchema: DetectPestDiseaseAndTreatmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
