import type { LucideIcon } from "lucide-react";
import { Mic, Clapperboard, Palette, Camera, Heart } from "lucide-react";

export type Post = {
  id: number;
  societyId: string;
  societyName: string;
  content: string;
  link?: string;
  timestamp: string;
  likes: number;
};

export type Society = {
  id: string;
  name: string;
  Icon: LucideIcon;
};

export const societies: Society[] = [
  { id: 'korus', name: 'Korus', Icon: Mic },
  { id: 'kalakaar', name: 'Kalakaar', Icon: Palette },
  { id: 'khwaahishhein', name: 'Khwaahishhein', Icon: Heart },
  { id: 'kreative-eye', name: 'Kreative Eye', Icon: Camera },
  { id: 'film-society', name: 'Film Society', Icon: Clapperboard },
];

export const initialPosts: Post[] = [
  {
    id: 1,
    societyId: 'korus',
    societyName: 'Korus',
    content: 'Auditions for the new semester are now open! We are looking for singers and instrumentalists. Show us what you\'ve got!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: 25,
  },
  {
    id: 2,
    societyId: 'korus',
    societyName: 'Korus',
    content: 'Register for our upcoming workshop on vocal techniques. Limited spots available!',
    link: 'https://forms.gle/example',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    likes: 42,
  },
  {
    id: 3,
    societyId: 'film-society',
    societyName: 'Film Society',
    content: 'Join us for a screening of "The Grand Budapest Hotel" this Friday. Venue details in the link.',
    link: 'https://www.google.com/maps/place/KIIT+Student+Activity+Center+-+KSAC/@20.3547193,85.8159678,17z',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    likes: 58,
  },
   {
    id: 4,
    societyId: 'kalakaar',
    societyName: 'Kalakaar',
    content: 'Our annual art exhibition is just around the corner. Get ready to be mesmerized by the amazing creations of our talented artists.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    likes: 78,
  },
];
