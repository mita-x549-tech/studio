'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  govtSchemeRecommendations,
  type GovtSchemeRecommendationsOutput,
} from '@/ai/flows/govt-scheme-recommendations';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Landmark, ListChecks, Star } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  farmerProfile: z.string().min(1, 'Profile is required.'),
  state: z.string().min(1, 'State is required.'),
  landSize: z.string().min(1, 'Land size is required.'),
});

export function GovtSchemesForm() {
  const [schemes, setSchemes] = useState<GovtSchemeRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { farmerProfile: '', state: '', landSize: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSchemes(null);
    try {
      const result = await govtSchemeRecommendations(values);
      setSchemes(result);
    } catch (error) {
      console.error('Error fetching schemes:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to find schemes. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Details</CardTitle>
          <CardDescription>Tell us about yourself to find the best schemes for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>State</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Haryana" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="landSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Land Size (in acres)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 5 acres" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="farmerProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Farmer Profile</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 45 years old, 20 years experience, grow cotton and wheat."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Find Schemes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Searching for relevant government schemes...</p>
        </div>
      )}

      {schemes && (
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold font-headline text-center">Recommended Government Schemes</h2>
          {schemes.schemes.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {schemes.schemes.map((scheme, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-lg hover:no-underline">
                    <div className="flex items-center gap-3">
                      <Landmark className="h-6 w-6 text-primary" />
                      {scheme.name}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 text-sm">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2 mb-1"><ListChecks className="h-4 w-4" /> Eligibility Criteria</h4>
                        <p className="pl-6 text-muted-foreground">{scheme.eligibilityCriteria}</p>
                      </div>
                       <div>
                        <h4 className="font-semibold flex items-center gap-2 mb-1"><Star className="h-4 w-4" /> Benefits</h4>
                        <p className="pl-6 text-muted-foreground">{scheme.benefits}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <Card className="text-center py-10">
              <CardContent>
                <Landmark className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium">No Schemes Found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  We couldn't find any specific schemes based on the profile provided.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </>
  );
}
