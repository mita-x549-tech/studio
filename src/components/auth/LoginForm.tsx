'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';

const emailSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

const otpSchema = z.object({
  otp: z
    .string()
    .min(6, { message: 'OTP must be 6 digits.' })
    .max(6, { message: 'OTP must be 6 digits.' }),
});

export function LoginForm() {
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: '' },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  function onEmailSubmit(data: z.infer<typeof emailSchema>) {
    setEmail(data.email);
    setStep('otp');
    toast({
      title: 'OTP Sent',
      description:
        'A one-time password has been sent to your email (this is a mock-up).',
    });
  }

  function onOtpSubmit(data: z.infer<typeof otpSchema>) {
    // Mock OTP verification
    console.log('Verifying OTP:', data.otp);
    toast({
      title: 'Login Successful',
      description: 'Welcome back!',
    });
    // In a real app, you would set an auth token here
    router.push('/');
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary rounded-full p-3 w-fit mb-4">
          <Mail className="h-6 w-6 text-primary-foreground" />
        </div>
        <CardTitle className="font-headline">
          {step === 'email' ? 'Login with Email' : 'Enter OTP'}
        </CardTitle>
        <CardDescription>
          {step === 'email'
            ? "We'll send a one-time password to your email."
            : `Enter the 6-digit code sent to ${email}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === 'email' ? (
          <Form {...emailForm}>
            <form
              onSubmit={emailForm.handleSubmit(onEmailSubmit)}
              className="space-y-6"
            >
              <FormField
                control={emailForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="you@example.com"
                        {...field}
                        autoComplete="email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Send OTP
              </Button>
            </form>
          </Form>
        ) : (
          <Form {...otpForm}>
            <form
              onSubmit={otpForm.handleSubmit(onOtpSubmit)}
              className="space-y-6"
            >
              <FormField
                control={otpForm.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>One-Time Password</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="123456"
                        {...field}
                        autoComplete="one-time-code"
                        inputMode="numeric"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Verify & Login
              </Button>
              <Button
                variant="link"
                size="sm"
                className="w-full"
                onClick={() => setStep('email')}
              >
                Back to email
              </Button>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
