export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  preferences: string;
};

export type Event = {
  id: string;
  name: string;
  organizer: string;
  location: string;
  date: string;
  description: string;
  capacity: number;
  category: string;
  tags: string[];
  imageId: string;
};

export type Registration = {
  id: string;
  userId: string;
  eventId: string;
};
