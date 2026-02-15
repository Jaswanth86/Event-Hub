'use client';

import { useAuth } from '@/context/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import type { Event } from '@/lib/types';
import { getRegisteredEventsForUser } from '@/lib/actions';
import { EventListDashboard } from '@/components/dashboard/event-list-dashboard';
import { SuggestedEvents } from '@/components/events/suggested-events';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated === false) {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      setIsLoading(true);
      getRegisteredEventsForUser(user.id)
        .then((userEvents) => {
          setEvents(userEvents);
        })
        .finally(() => setIsLoading(false));
    }
  }, [user]);

  if (!user || isAuthenticated === null) {
    return (
       <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-1/3 mb-2" />
        <Skeleton className="h-6 w-1/2 mb-8" />
        <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-12">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
            </div>
            <div className="lg:col-span-1">
                <Skeleton className="h-96 w-full" />
            </div>
        </div>
      </div>
    );
  }

  const upcomingEvents = events
    .filter((event) => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastEvents = events
    .filter((event) => new Date(event.date) < new Date())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Welcome, {user.name}
      </h1>
      <p className="text-muted-foreground mb-8">
        Here&apos;s what&apos;s happening in your event world.
      </p>

      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-12">
          {isLoading ? (
            <div>
              <Skeleton className="h-8 w-48 mb-4" />
              <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          ) : (
            <EventListDashboard
              title="Upcoming Events"
              events={upcomingEvents}
              emptyMessage="You have no upcoming events. Why not explore some?"
            />
          )}

          {isLoading ? (
            <div>
              <Skeleton className="h-8 w-48 mb-4" />
              <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          ) : (
            <EventListDashboard
              title="Past Events"
              events={pastEvents}
              emptyMessage="You haven't attended any events yet."
            />
          )}
        </div>
        <div className="lg:col-span-1">
          <Suspense fallback={<Skeleton className="h-96 w-full" />}>
            <SuggestedEvents userId={user.id} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
