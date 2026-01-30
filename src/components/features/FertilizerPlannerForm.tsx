'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  fertilizerSoilPlanning,
  type FertilizerSoilPlanningOutput,
} from '@/ai/flows/fertilizer-soil-planning';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Beaker, Calculator, DollarSign } from 'lucide-react';

const formSchema = z.object({
  soilType: z.string().min(1, 'Soil type is required.'),
  cropSelected: z.string().min(1, 'Crop is required.'),
  soilReport: z.string().min(1, 'Soil report is required.'),
});

export function FertilizerPlannerForm() {
  const [plan, setPlan] = useState<FertilizerSoilPlanningOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { soilType: '', cropSelected: '', soilReport: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPlan(null);
    try {
      const result = await fertilizerSoilPlanning(values);
      setPlan(result);
    } catch (error) {
      console.error('Error fetching fertilizer plan:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate fertilizer plan. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const planCards = [
    { title: 'Fertilizer Recommendations', icon: <Beaker className="h-6 w-6" />, content: plan?.fertilizerRecommendations },
    { title: 'NPK Calculations', icon: <Calculator className="h-6 w-6" />, content: plan?.npkCalculations },
    { title: 'Cost-Saving Options', icon: <DollarSign className="h-6 w-6" />, content: plan?.costSavingOptions },
  ];

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Soil & Crop Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="soilType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Soil Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Alluvial, Black Soil" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="cropSelected"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Selected</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Sugarcane" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="soilReport"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soil Report Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your soil report here, including NPK values."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Generating your custom fertilizer plan...</p>
        </div>
      )}

      {plan && (
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold font-headline text-center">Your Fertilizer & Soil Plan</h2>
          <div className="space-y-6">
            {planCards.map(p => p.content && (
              <Card key={p.title}>
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="text-primary">{p.icon}</div>
                  <CardTitle className="font-headline">{p.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm whitespace-pre-wrap">{p.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
