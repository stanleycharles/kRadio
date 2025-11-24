import type { Schedule, Guest } from '@/types';

export const weeklySchedule: Schedule[] = [
  { day: 'Monday', genre: 'Indie' },
  { day: 'Tuesday', genre: 'Experiental' },
  { day: 'Wednesday', genre: 'KRKDL Club' },
  { day: 'Thursday', genre: 'TBT' },
  { day: 'Friday', genre: 'Disco/House' },
  { day: 'Saturday', genre: 'Hip-Hop/RNB' },
  { day: 'Sunday', genre: 'Ambiant' },
];

export const guestMixes: Guest[] = [
  {
    name: 'PSE75',
    month: "June' 18",
    location: 'Paris, FR',
    soundcloudUrl: 'Soundcloud.com/PSE75',
    tracks: [
      {
        id: '1',
        artist: 'Daniel Klause',
        title: 'Is For Music (No Reasons)',
        duration: '5:12',
      },
      {
        id: '2',
        artist: 'Flori',
        title: 'Foldings',
        duration: '6:27',
      },
      {
        id: '3',
        artist: 'Marcellus Pittman',
        title: 'An Afternoons Delight.',
        duration: '6:47',
      },
      {
        id: '4',
        artist: 'Move D',
        title: 'Jus House',
        duration: '5:14',
      },
      {
        id: '5',
        artist: 'Rochesolos',
        title: 'Constant Elevation',
        duration: '6:58',
      },
      {
        id: '6',
        artist: 'Wayne Snow',
        title: 'Red Runner (Glenn Astro & IMYRMIND Remix)',
        duration: '6:26',
      },
      {
        id: '7',
        artist: 'Anthony Naples',
        title: 'El Portal',
        duration: '5:31',
      },
      {
        id: '8',
        artist: 'Christopher Rau & Smallpeople',
        title: 'Life Aquatic',
        duration: '8:28',
      },
      {
        id: '9',
        artist: 'Submerse',
        title: 'Everything Around Us',
        duration: '5:15',
      },
      {
        id: '10',
        artist: 'Whim-ee',
        title: 'UNT 037',
        duration: '7:23',
      },
    ],
  },
];
