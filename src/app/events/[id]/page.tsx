import { getEventById } from '@/lib/actions';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  CalendarIcon,
  MapPinIcon,
  UsersIcon,
  Tag,
} from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { RegistrationHandler } from '@/components/events/registration-handler';
import { Separator } from '@/components/ui/separator';
import { registrations as allRegistrations } from '@/lib/data';

export default async function EventDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const event = await getEventById(params.id);

  if (!event) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === event.imageId);
  const registeredCount = allRegistrations.filter(r => r.eventId === event.id).length;


  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        <div className="md:col-span-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg">
            {image ? (
              <Image
                src={image.imageUrl}
                alt={event.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
                data-ai-hint={image.imageHint}
              />
            ) : (
                <div className="bg-muted h-full w-full flex items-center justify-center">
                    <span className="text-muted-foreground">No Image</span>
                </div>
            )}
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">About this event</h2>
            <div className="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
              {event.description}
            </div>
          </div>
          {event.tags && event.tags.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="md:col-span-2">
          <div className="sticky top-20 rounded-lg border bg-card p-6 shadow-sm">
            <h1 className="text-3xl font-bold font-headline mb-2">{event.name}</h1>
            <p className="text-lg text-muted-foreground mb-4">
              by {event.organizer}
            </p>
            <Separator className="my-4" />
            <div className="space-y-4 text-sm">
              <div className="flex items-start">
                <CalendarIcon className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Date and Time</p>
                  <p className="text-muted-foreground">
                    {format(new Date(event.date), 'PPPP, p')}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPinIcon className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-muted-foreground">{event.location}</p>
                </div>
              </div>
              <div className="flex items-start">
                <UsersIcon className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Capacity</p>
                  <p className="text-muted-foreground">
                    {registeredCount} / {event.capacity} registered
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Tag className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">Category</p>
                  <Badge variant="outline" className="mt-1">{event.category}</Badge>
                </div>
              </div>
            </div>
            <Separator className="my-4" />
            <RegistrationHandler
              eventId={event.id}
              capacity={event.capacity}
              initialRegisteredCount={registeredCount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
