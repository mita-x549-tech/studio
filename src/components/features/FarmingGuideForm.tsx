'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  generateFarmingRoadmap,
  type FarmingRoadmapOutput,
  FarmingRoadmapInput,
} from '@/ai/flows/farming-roadmap';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Map, Tractor, Leaf, Droplets, Shield, Sun } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useUser, useFirestore } from '@/firebase';
import { saveRoadmap } from '@/lib/firebase/firestore';


const formSchema = z.object({
  cropName: z.string().min(1, 'Crop name is required.'),
  plotSize: z.string().min(1, 'Plot size is required.'),
  location: z.string().min(1, 'Location is required.'),
});

const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
        case 'fertilizer':
            return <Leaf className="h-5 w-5" />;
        case 'irrigation':
            return <Droplets className="h-5 w-5" />;
        case 'pest control':
            return <Shield className="h-5 w-5" />;
        default:
            return <Sun className="h-5 w-5" />;
    }
}

export function FarmingGuideForm() {
  const [roadmap, setRoadmap] = useState<FarmingRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropName: '',
      plotSize: '',
      location: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRoadmap(null);
    try {
      const result = await generateFarmingRoadmap(values);
      setRoadmap(result);

      if (user && firestore) {
        saveRoadmap(firestore, user.uid, values, result);
        toast({
          title: "Roadmap Saved!",
          description: "Your new farming roadmap has been saved to your list.",
        });
      }

    } catch (error) {
      console.error('Error generating roadmap:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate the farming roadmap. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Farm Details</CardTitle>
          <CardDescription>Provide some basic info to get your personalized roadmap.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="cropName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Tomato" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="plotSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plot Size</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 2 acres" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
               <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location (District, State)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Ludhiana, Punjab" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Roadmap
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {!user && !isLoading && (
        <Card className="mt-8">
            <CardContent className="pt-6">
                <div className="text-center">
                    <p>
                        <Link href="/login" className="underline font-bold">Log in</Link> or <Link href="/login" className="underline font-bold">Sign up</Link> to save your generated roadmaps.
                    </p>
                </div>
            </CardContent>
        </Card>
      )}

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Building your farming adventure...</p>
        </div>
      )}

      {roadmap && (
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold font-headline text-center">Your Farming Roadmap</h2>
          {roadmap.roadmap.length > 0 ? (
            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
              {roadmap.roadmap.map((step, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-lg hover:no-underline">
                    <div className="flex items-center gap-4">
                      <Tractor className="h-6 w-6 text-primary" />
                      <div className="text-left">
                        <div>{step.title}</div>
                        <div className="text-sm font-normal text-muted-foreground">Days {step.dayStart} - {step.dayEnd}</div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 text-sm pl-6 border-l-2 border-primary ml-3">
                     <p className="mb-4 text-muted-foreground">{step.description}</p>
                     <div className="space-y-4">
                       {step.tasks.map((task, taskIndex) => (
                         <div key={taskIndex} className="flex items-start gap-3">
                            <div className="text-primary mt-1">{getCategoryIcon(task.category)}</div>
                            <div>
                               <h4 className="font-semibold">{task.category}</h4>
                               <p className="text-muted-foreground">{task.action}</p>
                            </div>
                         </div>
                       ))}
                     </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <Card className="text-center py-10">
              <CardContent>
                <Map className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium">Could Not Generate Roadmap</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  We couldn't generate a roadmap for the provided details. Please try again.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </>
  );
}
