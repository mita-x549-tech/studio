import Image from 'next/image';
import {
  Bot,
  Bug,
  CloudSun,
  TestTube2,
  BarChart3,
  Landmark,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { FeatureCard } from '@/components/FeatureCard';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const features = [
  {
    title: 'AI Crop Advisor',
    description:
      'Intelligent advice on sowing, fertilizer, irrigation, and harvest care.',
    icon: <Bot className="h-8 w-8" />,
    href: '/crop-advisor',
  },
  {
    title: 'AI Pest & Disease Detection',
    description: 'Identify crop diseases from photos and get treatment suggestions.',
    icon: <Bug className="h-8 w-8" />,
    href: '/pest-detection',
  },
  {
    title: 'AI Weather Risk Alert',
    description: 'Automatic alerts for severe weather to help you take preemptive action.',
    icon: <CloudSun className="h-8 w-8" />,
    href: '/weather-alert',
  },
  {
    title: 'AI Fertilizer & Soil Planner',
    description: 'Optimal fertilizer recommendations based on your soil and crop.',
    icon: <TestTube2 className="h-8 w-8" />,
    href: '/fertilizer-planner',
  },
  {
    title: 'AI Mandi Price Predictor',
    description: 'Predict best selling times and prices by analyzing market data.',
    icon: <BarChart3 className="h-8 w-8" />,
    href: '/mandi-prices',
  },
  {
    title: 'AI Govt Scheme Assistant',
    description: 'Find relevant government schemes for your farm.',
    icon: <Landmark className="h-8 w-8" />,
    href: '/govt-schemes',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-farm');

  return (
    <div className="w-full">
      <section className="relative w-full h-[400px] md:h-[500px]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-headline">
            Revolutionizing Agriculture with AI
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
            KishaanGuide provides smart, data-driven insights to help you grow
            more, save more, and thrive.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button
              asChild
              size="lg"
            >
              <Link href="/farming-guide">
                Start Farming <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-accent-foreground"
            >
              <Link href="/my-roadmaps">
                <BookOpen className="mr-2 h-5 w-5" /> My Guides
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-accent-foreground"
            >
              <Link href="#features">
                Explore Features
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="container mx-auto py-16 px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-3xl font-bold text-center mb-12 font-headline">
          Our Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
}
