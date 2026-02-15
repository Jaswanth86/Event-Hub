import Link from 'next/link';
import { PartyPopper } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-4 flex items-center md:mb-0">
            <PartyPopper className="h-6 w-6 text-primary" />
            <span className="ml-2 text-lg font-bold">Eventide Hub</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Eventide Hub. All rights reserved.
          </p>
          <nav className="mt-4 flex space-x-4 md:mt-0">
            <Link
              href="/events"
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Events
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
