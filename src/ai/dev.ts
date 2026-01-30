'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/farming-roadmap.ts';
import '@/ai/flows/crop-advisor-recommendations.ts';
import '@/ai/flows/govt-scheme-recommendations.ts';
import '@/ai/flows/weather-risk-alerts-for-farmers.ts';
import '@/ai/flows/fertilizer-soil-planning.ts';
import '@/ai/flows/pest-disease-detection-and-treatment.ts';
