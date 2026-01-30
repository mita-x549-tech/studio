import { GovtSchemesForm } from '@/components/features/GovtSchemesForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function GovtSchemesPage() {
  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
      <Button asChild variant="ghost" className="mb-4">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>
      <h1 className="text-3xl font-bold mb-2 font-headline">AI Government Scheme Assistant</h1>
      <p className="text-muted-foreground mb-8">
        Find relevant government schemes based on your profile, state, and land size.
      </p>
      <GovtSchemesForm />
    </div>
  );
}
