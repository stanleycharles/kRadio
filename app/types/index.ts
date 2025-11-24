export interface Track {
  id: string;
  artist: string;
  title: string;
  duration: string;
}

export interface Guest {
  name: string;
  month: string;
  location: string;
  soundcloudUrl?: string;
  tracks: Track[];
}

export interface Schedule {
  day: string;
  genre: string;
}

export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  currentTrack: Track | null;
}
