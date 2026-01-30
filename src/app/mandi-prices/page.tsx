import { MandiPrices } from '@/components/features/MandiPrices';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function MandiPricesPage() {
  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
      <Button asChild variant="ghost" className="mb-4">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>
      <h1 className="text-3xl font-bold mb-2 font-headline">AI Mandi Price Predictor</h1>
      <p className="text-muted-foreground mb-8">
        Predict the best selling time and price trends by analyzing mandi data.
      </p>
      <MandiPrices />
    </div>
  );
}
