'use client';

import { useState, useEffect, useTransition } from 'react';
import { useAuth } from '@/context/auth-provider';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  cancelRegistration,
  getRegisteredEventsForUser,
  registerForEvent,
} from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type RegistrationHandlerProps = {
  eventId: string;
  capacity: number;
  initialRegisteredCount: number;
};

export function RegistrationHandler({
  eventId,
  capacity,
  initialRegisteredCount,
}: RegistrationHandlerProps) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    async function checkRegistration() {
      setIsLoading(true);
      const registeredEvents = await getRegisteredEventsForUser(user!.id);
      if (isMounted) {
        setIsRegistered(registeredEvents.some((event) => event.id === eventId));
        setIsLoading(false);
      }
    }
    checkRegistration();
    return () => { isMounted = false; };
  }, [user, isAuthenticated, eventId]);

  const handleRegister = () => {
    startTransition(async () => {
      const result = await registerForEvent(user!.id, eventId);
      if (result.error) {
        toast({ title: 'Registration Failed', description: result.error, variant: 'destructive' });
      } else {
        toast({ title: 'Success!', description: result.success });
        setIsRegistered(true);
        router.refresh();
      }
    });
  };

  const handleCancel = () => {
    startTransition(async () => {
      const result = await cancelRegistration(user!.id, eventId);
      if (result.error) {
        toast({ title: 'Cancellation Failed', description: result.error, variant: 'destructive' });
      } else {
        toast({ title: 'Success!', description: result.success });
        setIsRegistered(false);
        router.refresh();
      }
    });
  };

  if (isLoading) {
    return (
      <Button className="w-full" disabled>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading...
      </Button>
    );
  }

  if (!isAuthenticated) {
    return (
      <Button className="w-full" onClick={() => router.push(`/login?redirect=/events/${eventId}`)}>
        Login to Register
      </Button>
    );
  }

  if (isRegistered) {
    return (
      <Button variant="outline" className="w-full" onClick={handleCancel} disabled={isPending}>
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Cancel Registration"}
      </Button>
    );
  }

  if (initialRegisteredCount >= capacity) {
    return (
      <Button className="w-full" disabled>
        Sold Out
      </Button>
    );
  }

  return (
    <Button className="w-full" onClick={handleRegister} disabled={isPending}>
      {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Register Now"}
    </Button>
  );
}
