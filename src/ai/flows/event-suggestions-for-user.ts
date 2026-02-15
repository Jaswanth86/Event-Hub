'use server';
/**
 * @fileOverview A Genkit flow for generating personalized event suggestions based on user preferences and past interactions.
 *
 * - suggestEventsForUser - A function that handles the event suggestion process.
 * - EventSuggestionsForUserInput - The input type for the suggestEventsForUser function.
 * - EventSuggestionsForUserOutput - The return type for the suggestEventsForUser function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EventSuggestionsForUserInputSchema = z.object({
  userPreferences: z
    .string()
    .describe(
      "A description of the user's general preferences and interests. Examples: \"likes outdoor activities, music festivals\", \"prefers quiet indoor events, tech conferences.\""
    ),
  pastRegisteredEventCategories: z
    .array(z.string())
    .describe(
      'A list of categories of events the user has registered for in the past. Examples: ["Music", "Technology", "Sports"]'
    ),
  pastRegisteredEventLocations: z
    .array(z.string())
    .describe(
      'A list of locations of events the user has registered for in the past. Examples: ["New York", "San Francisco", "London"]'
    ),
  availableEvents: z
    .array(
      z.object({
        id: z.string().describe('The unique identifier of the event.'),
        name: z.string().describe('The name of the event.'),
        category: z.string().describe('The category of the event.'),
        location: z.string().describe('The location where the event will take place.'),
        description: z.string().describe('A brief description of the event.'),
      })
    )
    .describe(
      'A list of available events from which to suggest. The LLM should only suggest events from this list.'
    ),
});

export type EventSuggestionsForUserInput = z.infer<
  typeof EventSuggestionsForUserInputSchema
>;

const EventSuggestionsForUserOutputSchema = z.object({
  suggestedEventIds: z
    .array(z.string())
    .describe(
      'A list of unique IDs of the events suggested to the user, selected from the availableEvents.'
    ),
  reasoning: z
    .string()
    .describe('An explanation of why these events were suggested.'),
});

export type EventSuggestionsForUserOutput = z.infer<
  typeof EventSuggestionsForUserOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'eventSuggestionsForUserPrompt',
  input: { schema: EventSuggestionsForUserInputSchema },
  output: { schema: EventSuggestionsForUserOutputSchema },
  prompt: `You are an event suggestion AI. Your goal is to suggest events to a user based on their preferences, past interactions, and a list of available events.\n\nUser Preferences: {{{userPreferences}}}\nPast Registered Event Categories: {{{JSON.stringify pastRegisteredEventCategories}}}\nPast Registered Event Locations: {{{JSON.stringify pastRegisteredEventLocations}}}\n\nAvailable Events (choose only from this list and provide their IDs): \n{{#each availableEvents}}\nID: {{this.id}}\nName: {{this.name}}\nCategory: {{this.category}}\nLocation: {{this.location}}\nDescription: {{this.description}}\n---\n{{/each}}\n\nConsider the user's preferences and past registered events to suggest up to 3 relevant events from the 'Available Events' list. Provide the IDs of the suggested events and a brief reasoning for each suggestion.\n\nEnsure that the 'suggestedEventIds' array contains only valid IDs from the 'availableEvents' list. If no relevant events are found, return an empty array for 'suggestedEventIds'.`,
});

export async function suggestEventsForUser(
  input: EventSuggestionsForUserInput
): Promise<EventSuggestionsForUserOutput> {
  return eventSuggestionsForUserFlow(input);
}

const eventSuggestionsForUserFlow = ai.defineFlow(
  {
    name: 'eventSuggestionsForUserFlow',
    inputSchema: EventSuggestionsForUserInputSchema,
    outputSchema: EventSuggestionsForUserOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
