'use client';

import { getEventSuggestions } from '@/lib/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import { EventCard } from './event-card';
import { useEffect, useState } from 'react';
import type { Event } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export function SuggestedEvents({ userId }: { userId: string }) {
  const [suggestions, setSuggestions] = useState<Event[]>([]);
  const [reasoning, setReasoning] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    getEventSuggestions(userId)
      .then((data) => {
        if (isMounted) {
          setSuggestions(data.suggestions);
          setReasoning(data.reasoning);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (isLoading) {
    return (
      <Card className="sticky top-20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-primary" />
            <CardTitle>For You</CardTitle>
          </div>
          <CardDescription>
            AI-powered suggestions based on your activity.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
          <div className="space-y-2 pt-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-primary" />
          <CardTitle>For You</CardTitle>
        </div>
        <CardDescription>
          AI-powered suggestions based on your activity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {suggestions.length > 0 ? (
          <div className="space-y-6">
            <div className="space-y-4">
              {suggestions.map((event) => (
                <div
                  key={event.id}
                  className="transform transition-transform hover:scale-105"
                >
                  <EventCard event={event} />
                </div>
              ))}
            </div>
            <div>
              <h4 className="font-semibold mb-2">Why these suggestions?</h4>
              <p className="text-sm text-muted-foreground italic">
                &quot;{reasoning}&quot;
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            Register for some events to get personalized recommendations!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
