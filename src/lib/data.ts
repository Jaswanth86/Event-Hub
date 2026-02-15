import { Event, Registration, User } from '@/lib/types';
import { addDays, subDays } from 'date-fns';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    passwordHash: '$2b$10$fakerpasswordhash1',
    preferences: 'Loves electronic music and hackathons.',
  },
  {
    id: 'user-2',
    name: 'Maria Garcia',
    email: 'maria@example.com',
    passwordHash: '$2b$10$fakerpasswordhash2',
    preferences: 'Interested in fine arts, wine tasting, and networking events.',
  },
];

export const events: Event[] = [
  {
    id: 'event-1',
    name: 'Synthwave Nights',
    organizer: 'Music Mania',
    location: 'New York, NY',
    date: addDays(new Date(), 14).toISOString(),
    description:
      'An immersive night of retro-futuristic electronic music. Featuring top synthwave DJs and a stunning visual show.',
    capacity: 200,
    category: 'Music',
    tags: ['Electronic', 'Synthwave', 'Live DJ'],
    imageId: 'event-1',
  },
  {
    id: 'event-2',
    name: 'Future of AI Hackathon',
    organizer: 'Tech Innovators',
    location: 'San Francisco, CA',
    date: addDays(new Date(), 30).toISOString(),
    description:
      'A 48-hour hackathon to build the next generation of AI applications. Prizes, mentorship, and networking opportunities await.',
    capacity: 100,
    category: 'Technology',
    tags: ['AI', 'Hackathon', 'Programming'],
    imageId: 'event-2',
  },
  {
    id: 'event-3',
    name: 'Modern Art Exhibition',
    organizer: 'Art Collective',
    location: 'Chicago, IL',
    date: addDays(new Date(), 7).toISOString(),
    description:
      'A curated exhibition of modern and contemporary art from emerging artists around the world.',
    capacity: 300,
    category: 'Art',
    tags: ['Exhibition', 'Modern Art', 'Gallery'],
    imageId: 'event-3',
  },
  {
    id: 'event-4',
    name: 'City Marathon 2024',
    organizer: 'City Sports Council',
    location: 'New York, NY',
    date: addDays(new Date(), 60).toISOString(),
    description:
      'Join thousands of runners in the annual city marathon. A challenging and rewarding experience for all skill levels.',
    capacity: 5000,
    category: 'Sports',
    tags: ['Running', 'Marathon', 'Fitness'],
    imageId: 'event-4',
  },
  {
    id: 'event-5',
    name: 'Gourmet Food & Wine Festival',
    organizer: 'Taste Makers',
    location: 'Austin, TX',
    date: addDays(new Date(), 25).toISOString(),
    description:
      'Indulge in a weekend of gourmet food, fine wines, and cooking demonstrations from celebrity chefs.',
    capacity: 500,
    category: 'Food & Drink',
    tags: ['Food', 'Wine', 'Festival'],
    imageId: 'event-5',
  },
  {
    id: 'event-6',
    name: 'Startup Pitch Night',
    organizer: 'Venture Hub',
    location: 'San Francisco, CA',
    date: addDays(new Date(), 10).toISOString(),
    description:
      'Watch the hottest new startups pitch their ideas to a panel of investors. A great networking opportunity for entrepreneurs.',
    capacity: 150,
    category: 'Business',
    tags: ['Startups', 'Networking', 'Investing'],
    imageId: 'event-6',
  },
  {
    id: 'event-7',
    name: 'Indie Rock Fest',
    organizer: 'Music Mania',
    location: 'Austin, TX',
    date: addDays(new Date(), 45).toISOString(),
    description:
      'A three-day festival showcasing the best in indie rock. Multiple stages, food trucks, and art installations.',
    capacity: 1000,
    category: 'Music',
    tags: ['Indie Rock', 'Festival', 'Live Music'],
    imageId: 'event-7',
  },
  {
    id: 'event-8',
    name: 'Web3 & Blockchain Summit',
    organizer: 'Tech Innovators',
    location: 'Online',
    date: addDays(new Date(), 20).toISOString(),
    description:
      'A virtual summit exploring the latest trends in Web3, blockchain, and decentralized technologies. Hear from industry leaders.',
    capacity: 2000,
    category: 'Technology',
    tags: ['Web3', 'Blockchain', 'Virtual'],
    imageId: 'event-8',
  },
  {
    id: 'event-9',
    name: 'Street Art Tour',
    organizer: 'Art Collective',
    location: 'New York, NY',
    date: addDays(new Date(), 5).toISOString(),
    description:
      'A guided walking tour of the most iconic street art and murals in Brooklyn. Discover the stories behind the art.',
    capacity: 30,
    category: 'Art',
    tags: ['Tour', 'Street Art', 'Graffiti'],
    imageId: 'event-9',
  },
  {
    id: 'event-10',
    name: 'Yoga in the Park',
    organizer: 'City Sports Council',
    location: 'Chicago, IL',
    date: addDays(new Date(), 12).toISOString(),
    description:
      'A relaxing morning of outdoor yoga suitable for all levels. Bring your own mat and find your zen.',
    capacity: 100,
    category: 'Sports',
    tags: ['Yoga', 'Wellness', 'Outdoor'],
    imageId: 'event-10',
  },
  {
    id: 'event-11',
    name: 'Craft Beer Tasting',
    organizer: 'Taste Makers',
    location: 'Austin, TX',
    date: addDays(new Date(), 18).toISOString(),
    description:
      'Sample a wide variety of craft beers from local and national breweries. Meet the brewers and learn about their process.',
    capacity: 80,
    category: 'Food & Drink',
    tags: ['Beer', 'Tasting', 'Brewery'],
    imageId: 'event-11',
  },
  {
    id: 'event-12',
    name: 'Digital Marketing Conference',
    organizer: 'Venture Hub',
    location: 'Online',
    date: addDays(new Date(), 40).toISOString(),
    description:
      'Learn the latest strategies in SEO, content marketing, and social media from top experts in the field.',
    capacity: 500,
    category: 'Business',
    tags: ['Marketing', 'Conference', 'Virtual'],
    imageId: 'event-12',
  },
  {
    id: 'event-13',
    name: 'Jazz in the Garden',
    organizer: 'Music Mania',
    location: 'Chicago, IL',
    date: subDays(new Date(), 10).toISOString(),
    description:
      'A historical event: an evening of smooth jazz in a beautiful botanical garden setting. A perfect date night.',
    capacity: 250,
    category: 'Music',
    tags: ['Jazz', 'Outdoor', 'Concert'],
    imageId: 'event-13',
  },
  {
    id: 'event-14',
    name: 'Cloud Computing Workshop',
    organizer: 'Tech Innovators',
    location: 'San Francisco, CA',
    date: subDays(new Date(), 30).toISOString(),
    description:
      'A past hands-on workshop covering the fundamentals of cloud computing with AWS and Google Cloud.',
    capacity: 50,
    category: 'Technology',
    tags: ['Cloud', 'Workshop', 'AWS'],
    imageId: 'event-14',
  },
  {
    id: 'event-15',
    name: 'Photography Walk',
    organizer: 'Art Collective',
    location: 'Austin, TX',
    date: subDays(new Date(), 5).toISOString(),
    description:
      'A past event: a guided photography walk through the scenic parts of the city, focusing on architecture and street life.',
    capacity: 25,
    category: 'Art',
    tags: ['Photography', 'Workshop', 'Tour'],
    imageId: 'event-15',
  },
];

export let registrations: Registration[] = [
  { id: 'reg-1', userId: 'user-1', eventId: 'event-14' }, // Past event for user 1
  { id: 'reg-2', userId: 'user-1', eventId: 'event-2' }, // Upcoming event for user 1
  { id: 'reg-3', userId: 'user-2', eventId: 'event-13' }, // Past event for user 2
  { id: 'reg-4', userId: 'user-2', eventId: 'event-3' }, // Upcoming event for user 2
];
