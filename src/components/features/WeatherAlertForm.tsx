'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  weatherRiskAlertsForFarmers,
  type WeatherRiskAlertsForFarmersOutput,
} from '@/ai/flows/weather-risk-alerts-for-farmers';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, AlertTriangle, Shield, CloudRain } from 'lucide-react';

const formSchema = z.object({
  location: z.string().min(1, 'Location is required.'),
  crop: z.string().min(1, 'Crop is required.'),
});

const getSeverityIcon = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'high':
      return <AlertTriangle className="h-5 w-5 text-destructive" />;
    case 'medium':
      return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
    default:
      return <Shield className="h-5 w-5 text-blue-500" />;
  }
};

export function WeatherAlertForm() {
  const [alerts, setAlerts] = useState<WeatherRiskAlertsForFarmersOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { location: '', crop: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAlerts(null);
    try {
      const result = await weatherRiskAlertsForFarmers(values);
      setAlerts(result);
    } catch (error) {
      console.error('Error fetching weather alerts:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get weather alerts. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Check Weather Risks</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Nashik, Maharashtra" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="crop"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Grapes" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get Weather Alerts
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">Checking for weather risks...</p>
        </div>
      )}

      {alerts && (
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold font-headline text-center">Weather Risk Report</h2>
          {alerts.alerts.length > 0 ? (
            <div className="space-y-4">
              {alerts.alerts.map((alert, index) => (
                <Alert key={index} variant={alert.severity.toLowerCase() === 'high' ? 'destructive' : 'default'}>
                  {getSeverityIcon(alert.severity)}
                  <AlertTitle className="font-headline flex items-center justify-between">
                    <span>{alert.type}</span>
                    <span className={cn(
                      "text-sm font-bold",
                      alert.severity.toLowerCase() === 'high' && 'text-destructive',
                      alert.severity.toLowerCase() === 'medium' && 'text-yellow-600',
                      alert.severity.toLowerCase() === 'low' && 'text-blue-600',
                    )}>
                      {alert.severity} Risk
                    </span>
                  </AlertTitle>
                  <AlertDescription>
                    {alert.message}
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          ) : (
            <Card className="text-center py-10">
              <CardContent>
                <CloudRain className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium">No Major Risks Detected</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  The weather seems clear for your crop at the moment.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </>
  );
}
