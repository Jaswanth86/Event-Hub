'use server';

import { z } from 'zod';
import { users, events, registrations } from '@/lib/data';
import type { Event, Registration, User } from '@/lib/types';
import {
  suggestEventsForUser,
  type EventSuggestionsForUserInput,
} from '@/ai/flows/event-suggestions-for-user';
import { revalidatePath } from 'next/cache';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

export async function login(values: z.infer<typeof loginSchema>) {
  try {
    const validatedFields = loginSchema.safeParse(values);
    if (!validatedFields.success) {
      return { error: 'Invalid fields!' };
    }

    const { email } = validatedFields.data;
    const user = users.find((u) => u.email === email);

    if (!user) {
      return { error: 'Invalid email or password.' };
    }
    // In a real app, you would use bcrypt.compare to check the password
    // For this mock, we'll just pretend the password is correct.

    const { passwordHash, ...userWithoutPassword } = user;
    return { success: 'Login successful!', user: userWithoutPassword };
  } catch (error) {
    return { error: 'An unexpected error occurred.' };
  }
}

const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function register(values: z.infer<typeof registerSchema>) {
  try {
    const validatedFields = registerSchema.safeParse(values);
    if (!validatedFields.success) {
      return { error: 'Invalid fields!' };
    }

    const { email, name } = validatedFields.data;

    if (users.some((u) => u.email === email)) {
      return { error: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `user-${users.length + 1}`,
      name,
      email,
      passwordHash: `hashed_${values.password}`, // Mock hashing
      preferences: 'New user with no preferences yet.',
    };

    users.push(newUser);
    const { passwordHash, ...userWithoutPassword } = newUser;

    return { success: 'Registration successful!', user: userWithoutPassword };
  } catch (error) {
    return { error: 'An unexpected error occurred.' };
  }
}

type GetEventsParams = {
  search?: string;
  category?: string;
  location?: string;
  date?: string;
};

export async function getEvents(params: GetEventsParams) {
  let filteredEvents = [...events];

  if (params.search) {
    filteredEvents = filteredEvents.filter((event) =>
      event.name.toLowerCase().includes(params.search!.toLowerCase())
    );
  }
  if (params.category) {
    filteredEvents = filteredEvents.filter(
      (event) => event.category === params.category
    );
  }
  if (params.location) {
    filteredEvents = filteredEvents.filter(
      (event) => event.location === params.location
    );
  }
  // date filter could be more complex (e.g., this week, this month)
  // For now, we'll skip implementing it for simplicity.

  return { events: filteredEvents };
}

export async function getEventById(id: string) {
  return events.find((event) => event.id === id);
}

export async function getRegistrationsForUser(userId: string) {
  return registrations.filter((reg) => reg.userId === userId);
}

export async function getRegisteredEventsForUser(userId: string) {
  const userRegistrations = await getRegistrationsForUser(userId);
  const registeredEventIds = userRegistrations.map((reg) => reg.eventId);
  return events.filter((event) => registeredEventIds.includes(event.id));
}

export async function registerForEvent(userId: string, eventId: string) {
  const event = await getEventById(eventId);
  if (!event) {
    return { error: 'Event not found.' };
  }

  const userRegistrations = await getRegistrationsForUser(userId);
  if (userRegistrations.some((reg) => reg.eventId === eventId)) {
    return { error: 'You are already registered for this event.' };
  }

  const currentRegistrations = registrations.filter(
    (reg) => reg.eventId === eventId
  ).length;
  if (currentRegistrations >= event.capacity) {
    return { error: 'This event is sold out.' };
  }

  const newRegistration: Registration = {
    id: `reg-${registrations.length + 1}`,
    userId,
    eventId,
  };
  registrations.push(newRegistration);

  revalidatePath('/dashboard');
  revalidatePath(`/events/${eventId}`);
  return { success: 'Successfully registered for the event!' };
}

export async function cancelRegistration(userId: string, eventId: string) {
  const registrationIndex = registrations.findIndex(
    (reg) => reg.userId === userId && reg.eventId === eventId
  );

  if (registrationIndex === -1) {
    return { error: 'Registration not found.' };
  }

  registrations.splice(registrationIndex, 1);

  revalidatePath('/dashboard');
  revalidatePath(`/events/${eventId}`);
  return { success: 'Your registration has been cancelled.' };
}

export async function getEventSuggestions(userId: string) {
  try {
    const user = users.find((u) => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    const registeredEvents = await getRegisteredEventsForUser(userId);
    const pastRegisteredEventCategories = [
      ...new Set(registeredEvents.map((e) => e.category)),
    ];
    const pastRegisteredEventLocations = [
      ...new Set(registeredEvents.map((e) => e.location)),
    ];

    const availableEvents = events.filter((event) => {
      const isRegistered = registeredEvents.some((re) => re.id === event.id);
      const isPast = new Date(event.date) < new Date();
      return !isRegistered && !isPast;
    });

    const input: EventSuggestionsForUserInput = {
      userPreferences: user.preferences,
      pastRegisteredEventCategories,
      pastRegisteredEventLocations,
      availableEvents: availableEvents.map(
        ({ id, name, category, location, description }) => ({
          id,
          name,
          category,
          location,
          description,
        })
      ),
    };

    const suggestions = await suggestEventsForUser(input);

    const suggestedEvents = events.filter((e) =>
      suggestions.suggestedEventIds.includes(e.id)
    );

    return {
      suggestions: suggestedEvents,
      reasoning: suggestions.reasoning,
    };
  } catch (error) {
    console.error('Error getting event suggestions:', error);
    return { suggestions: [], reasoning: 'Could not fetch suggestions.' };
  }
}
