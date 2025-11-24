# KRKDL Radio - Modern Web Application

A modern implementation of KRKDL Radio built with cutting-edge 2025 technologies.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management
- **React 19** - Latest React features

## Features

- 24/7 Alternative radio streaming
- Weekly schedule (Monday: Indie, Tuesday: Experimental, etc.)
- Guest mix showcase (TAPE/10)
- Fully responsive design (mobile & desktop)
- Audio player with play/pause, seek, and volume controls
- Clean, minimalist UI matching original design

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── live/              # Live streaming page
│   ├── tape10/            # Guest mixes (Opentape)
│   ├── guestlist/         # Guestlist info
│   ├── shop/              # Shop (coming soon)
│   └── contact/           # Contact page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Logo.tsx           # KRKDL logo
│   ├── Schedule.tsx       # Weekly schedule
│   └── AudioPlayer.tsx    # Audio player
├── lib/                   # Utilities
│   ├── store.ts          # Zustand state management
│   └── data.ts           # Static data (schedule, guests)
└── types/                 # TypeScript types
    └── index.ts
```

## Pages

- **/** - Home page with schedule and logo
- **/live** - Live streaming page
- **/tape10** - Guest mixes with tracklist (Opentape integration)
- **/guestlist** - Information about guest submissions
- **/shop** - Merchandise (coming soon)
- **/contact** - Contact information

## Audio Player

The audio player supports:
- Play/Pause controls
- Seek bar for navigation
- Volume control
- Track information display
- Time display (current/total)

## Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Desktop: >= 768px

## Customization

### Adding New Guest Mixes

Edit `lib/data.ts` and add new guest objects to the `guestMixes` array:

```typescript
{
  name: 'Artist Name',
  month: "Month' Year",
  location: 'City, Country',
  soundcloudUrl: 'Soundcloud.com/artist',
  tracks: [...]
}
```

### Modifying Schedule

Edit the `weeklySchedule` array in `lib/data.ts`.

## License

© KRKDL 2017-2025
