import { getEvents } from '@/lib/actions';
import { EventFilters } from '@/components/events/event-filters';
import { EventList } from '@/components/events/event-list';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

type EventsPageProps = {
  searchParams: {
    search?: string;
    category?: string;
    location?: string;
  };
};

export default async function EventsPage({ searchParams }: EventsPageProps) {
  // Fetch all once to populate filters. In a real app with a DB, this would be more efficient.
  const { events: allEvents } = await getEvents({});
  const categories = [...new Set(allEvents.map((e) => e.category))].sort();
  const locations = [...new Set(allEvents.map((e) => e.location))].sort();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline">
          Find Your Next Experience
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our collection of events and find something that excites you.
        </p>
      </div>
      <div className="sticky top-14 z-40 bg-background/95 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <EventFilters categories={categories} locations={locations} />
      </div>
      <Suspense fallback={<EventListSkeleton />}>
        <FilteredEventList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function FilteredEventList({ searchParams }: EventsPageProps) {
  const { events } = await getEvents(searchParams);
  return <EventList events={events} />;
}

function EventListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[200px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
