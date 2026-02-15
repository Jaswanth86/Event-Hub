'use client';

import Link from 'next/link';
import { PartyPopper } from 'lucide-react';
import { useAuth } from '@/context/auth-provider';
import { Button } from '@/components/ui/button';
import { UserNav } from '@/components/common/user-nav';

export function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <PartyPopper className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">Eventide Hub</span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/events"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Events
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          {isAuthenticated ? (
            <UserNav />
          ) : (
            <div className='flex items-center gap-2'>
              <Button asChild variant="ghost">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
