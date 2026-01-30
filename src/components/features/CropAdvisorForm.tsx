'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  getCropRecommendations,
  type CropRecommendationsOutput,
} from '@/ai/flows/crop-advisor-recommendations';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Seedling, Droplets, Recycle, Tractor } from 'lucide-react';

const formSchema = z.object({
  crop: z.string().min(1, 'Crop is required.'),
  location: z.string().min(1, 'Location is required.'),
  weather: z.string().min(1, 'Weather is required.'),
  stage: z.string().min(1, 'Crop stage is required.'),
});

export function CropAdvisorForm() {
  const [recommendations, setRecommendations] = useState<CropRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: '',
      location: '',
      weather: '',
      stage: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await getCropRecommendations(values);
      setRecommendations(result);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get recommendations. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const recommendationCards = [
    { title: 'Sowing', icon: <Seedling className="h-6 w-6" />, content: recommendations?.sowingRecommendations },
    { title: 'Fertilizer', icon: <Recycle className="h-6 w-6" />, content: recommendations?.fertilizerRecommendations },
    { title: 'Irrigation', icon: <Droplets className="h-6 w-6" />, content: recommendations?.irrigationRecommendations },
    { title: 'Harvest Care', icon: <Tractor className="h-6 w-6" />, content: recommendations?.harvestCareRecommendations },
  ]

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Farm's Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="crop"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Wheat, Rice" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Punjab, India" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weather"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Weather</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Sunny, 25°C" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Growth Stage</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Germination, Flowering" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get Recommendations
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Generating your tailored recommendations...</p>
        </div>
      )}

      {recommendations && (
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold font-headline text-center">Your AI-Powered Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendationCards.map(rec => rec.content && (
              <Card key={rec.title} className="bg-card">
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="text-primary">{rec.icon}</div>
                  <CardTitle className="font-headline">{rec.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm whitespace-pre-wrap">{rec.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
