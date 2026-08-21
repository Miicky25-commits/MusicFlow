export type ColorStyle = 'amber' | 'emerald' | 'indigo';

export interface Song {
  id: string;
  title: string;
  artist: string;
  artistId?: string;
  album: string;
  albumId?: string;
  coverUrl: string;
  audioUrl: string;
  duration: number; // in seconds
  genre: string;
  bpm?: number;
  releaseYear?: number;
  plays?: number;
  liked?: boolean;
  synthPreset?: 'lofi' | 'synthwave' | 'house' | 'acoustic' | 'ambient' | 'cyberpunk' | 'classical' | 'funk';
  lyrics?: { time: number; text: string }[];
  isCustomUpload?: boolean;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  color?: string;
  songIds: string[];
  createdAt: string;
  author: string;
  isCustom?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  banner: string;
  bio: string;
  monthlyListeners: number;
  genres: string[];
  topSongIds: string[];
  emoji?: string;
  country?: string;
  category?: 'afrobeat' | 'electro' | 'soul' | 'pop' | 'all';
  hits?: string[];
  socials?: {
    instagram?: string;
    spotify?: string;
    youtube?: string;
    facebook?: string;
  };
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  coverUrl: string;
  year: number;
  songIds: string[];
  genre: string;
}

export type RepeatMode = 'off' | 'all' | 'one';
export type VisualizerMode = 'bars' | 'wave' | 'radial' | 'neon';

export interface EqualizerSettings {
  enabled: boolean;
  preset: 'flat' | 'bass_boost' | 'vocal' | 'rock' | 'electronic' | 'acoustic' | 'jazz';
  bands: {
    '60Hz': number;  // -12 to 12 dB
    '250Hz': number;
    '1kHz': number;
    '4kHz': number;
    '16kHz': number;
  };
  bassBoost: number; // 0 to 10
  spatial: number;   // 0 to 10
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'Gratuit' | 'Premium Hi-Fi' | 'Artiste';
  streamingQuality: '128kbps' | '320kbps' | 'Lossless FLAC';
  theme: 'dark' | 'midnight' | 'neon';
}

export type ActiveTab = 'home' | 'explore' | 'artists' | 'library' | 'playlist' | 'artist' | 'album' | 'architecture';
