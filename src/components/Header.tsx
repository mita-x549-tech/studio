import { Logo } from './Logo';
import { AuthButton } from '@/components/auth/AuthButton';

export default function Header() {
  return (
    <header className="w-full border-b sticky top-0 z-50 border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between">
        <Logo />
        <nav>
          <AuthButton />
        </nav>
      </div>
    </header>
  );
}
