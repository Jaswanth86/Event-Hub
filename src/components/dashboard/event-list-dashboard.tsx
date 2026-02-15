import type { Event } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';
import { CalendarIcon, MapPinIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type EventListDashboardProps = {
  title: string;
  events: Event[];
  emptyMessage: string;
};

export function EventListDashboard({
  title,
  events,
  emptyMessage,
}: EventListDashboardProps) {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      {events.length > 0 ? (
        <div className="space-y-4">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden transition-shadow hover:shadow-md">
              <div className="flex flex-col sm:flex-row">
                <div className="relative w-full h-32 sm:w-40 sm:h-auto flex-shrink-0">
                  <Image
                    src={PlaceHolderImages.find(p => p.id === event.imageId)?.imageUrl || 'https://picsum.photos/seed/placeholder/400/300'}
                    alt={event.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 160px"
                  />
                </div>
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div>
                    <CardTitle className="text-lg mb-1">
                      <Link href={`/events/${event.id}`} className="hover:underline hover:text-primary transition-colors">
                        {event.name}
                      </Link>
                    </CardTitle>
                    <CardDescription className="flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-1 text-sm pt-1">
                      <span className="flex items-center">
                        <CalendarIcon className="mr-1.5 h-4 w-4" />
                        {format(new Date(event.date), 'MMM d, yyyy')}
                      </span>
                      <span className="flex items-center">
                        <MapPinIcon className="mr-1.5 h-4 w-4" />
                        {event.location}
                      </span>
                    </CardDescription>
                  </div>
                  <div className="mt-4">
                    <Button asChild variant="outline" size="sm">
                       <Link href={`/events/${event.id}`}>View Details</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">{emptyMessage}</p>
          {title.includes('Upcoming') && (
            <Button asChild variant="link" className="mt-2">
              <Link href="/events">Explore Events</Link>
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
