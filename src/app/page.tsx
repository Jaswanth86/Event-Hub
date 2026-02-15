import { Button } from '@/components/ui/button';
import { getEvents } from '@/lib/actions';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EventCard } from '@/components/events/event-card';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');
  const { events } = await getEvents({});
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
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
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight drop-shadow-lg">
            Discover Your Next Event
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 drop-shadow-md">
            Eventide Hub is your gateway to unforgettable experiences. Browse,
            register, and manage your events all in one place.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold">
            <Link href="/events">
              Explore Events <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Featured Events
            </h2>
            <p className="mt-2 text-muted-foreground md:text-lg">
              Check out some of the most popular events happening soon.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
