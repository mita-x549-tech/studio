import { Leaf } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="p-1.5 bg-primary rounded-md group-hover:bg-primary/90 transition-colors">
        <Leaf className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="font-bold text-lg font-headline">KishaanGuide</span>
    </Link>
  );
}
