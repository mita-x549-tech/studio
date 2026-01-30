import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
}

export function FeatureCard({
  title,
  description,
  icon,
  href,
}: FeatureCardProps) {
  return (
    <Link href={href} className="group">
      <Card className="h-full hover:border-primary transition-all duration-300 hover:shadow-lg flex flex-col">
        <CardHeader className="flex flex-row items-center gap-4 pb-2">
          <div className="text-primary">{icon}</div>
          <CardTitle className="font-headline">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{description}</CardDescription>
        </CardContent>
        <div className="p-6 pt-0 flex justify-end">
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </Card>
    </Link>
  );
}
