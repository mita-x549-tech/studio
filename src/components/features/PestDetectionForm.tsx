'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  detectPestDiseaseAndTreatment,
  type DetectPestDiseaseAndTreatmentOutput,
} from '@/ai/flows/pest-disease-detection-and-treatment';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload, Microscope, ShieldCheck } from 'lucide-react';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  photoDataUri: z.string().min(1, 'Please upload an image.'),
});

export function PestDetectionForm() {
  const [result, setResult] = useState<DetectPestDiseaseAndTreatmentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { photoDataUri: '' },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setImagePreview(null);
      form.setValue('photoDataUri', '');
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);

    const reader = new FileReader();
    reader.onloadend = () => {
      form.setValue('photoDataUri', reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const apiResult = await detectPestDiseaseAndTreatment(values);
      setResult(apiResult);
    } catch (error) {
      console.error('Error detecting pest/disease:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to analyze the image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Upload Crop Image</CardTitle>
          <CardDescription>We'll analyze the image to detect any pests or diseases.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="crop-photo">Crop Photo</Label>
                <div className="flex items-center gap-4">
                  {imagePreview && (
                    <Image src={imagePreview} alt="Crop preview" width={100} height={100} className="rounded-md object-cover aspect-square" />
                  )}
                  <Input id="crop-photo" type="file" accept="image/*" onChange={handleFileChange} className="flex-grow" />
                </div>
                <FormMessage>{form.formState.errors.photoDataUri?.message}</FormMessage>
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Analyze Image
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Analyzing your image with AI...</p>
        </div>
      )}

      {result && (
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold font-headline text-center">Analysis Result</h2>
          <Card>
            <CardHeader className="flex flex-row items-center gap-3">
              <Microscope className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline">Identification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">{result.identification.disease}</p>
              <p className="text-sm text-muted-foreground">
                Confidence: {Math.round(result.identification.confidence * 100)}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline">Treatment & Prevention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold">Treatment Measures</h4>
                <p className="text-sm whitespace-pre-wrap">{result.treatment.treatmentMeasures}</p>
              </div>
              <div>
                <h4 className="font-semibold">Prevention Measures</h4>
                <p className="text-sm whitespace-pre-wrap">{result.treatment.preventionMeasures}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
