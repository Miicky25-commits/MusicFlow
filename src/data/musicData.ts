import { Song, Playlist, Artist, Album } from '../types';

export const INITIAL_SONGS: Song[] = [
  {
    id: 'song-1',
    title: 'Midnight Horizon',
    artist: 'Neon Mirage',
    artistId: 'artist-1',
    album: 'Cyber Dreams 2088',
    albumId: 'album-1',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    audioUrl: 'https://cdn.freesound.org/previews/612/612627_5674468-lq.mp3',
    duration: 184,
    genre: 'Synthwave',
    bpm: 120,
    releaseYear: 2025,
    plays: 1420500,
    liked: false,
    synthPreset: 'synthwave',
    lyrics: [
      { time: 0, text: '♪ (Intro synthwave rythmé)' },
      { time: 14, text: 'Dans les lumières pourpres de la nuit' },
      { time: 24, text: 'La ville défile sous la pluie d’argent' },
      { time: 36, text: 'Un battement régulier, une lueur infinie' },
      { time: 48, text: 'Vers un horizon sans fin ni tourment' },
      { time: 60, text: 'Midnight Horizon, retiens le temps' }
    ]
  },
  {
    id: 'song-2',
    title: 'Rainy Coffee Shop',
    artist: 'Lo-Fi Lounge',
    artistId: 'artist-2',
    album: 'Study & Chill Vol. 3',
    albumId: 'album-2',
    coverUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    audioUrl: 'https://cdn.freesound.org/previews/563/563821_11861866-lq.mp3',
    duration: 152,
    genre: 'Lo-Fi',
    bpm: 78,
    releaseYear: 2024,
    plays: 2890100,
    liked: false,
    synthPreset: 'lofi',
    lyrics: [
      { time: 0, text: '♪ (Bruit doux de pluie et crépitement de vinyle)' },
      { time: 12, text: 'Une tasse chaude fumante à la main' },
      { time: 28, text: 'Les gouttes perlent sur la vitre du matin' }
    ]
  },
  {
    id: 'song-3',
    title: 'Starlight Pulse',
    artist: 'Aura Nova',
    artistId: 'artist-3',
    album: 'Celestial Echoes',
    albumId: 'album-3',
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    audioUrl: 'https://cdn.freesound.org/previews/615/615560_5674468-lq.mp3',
    duration: 210,
    genre: 'Deep House',
    bpm: 124,
    releaseYear: 2025,
    plays: 875000,
    liked: false,
    synthPreset: 'house',
    lyrics: [
      { time: 0, text: '♪ (Kick profond et accords atmosphériques)' },
      { time: 18, text: 'Feel the bassline taking over' },
      { time: 40, text: 'Moving through the atmosphere' }
    ]
  },
  {
    id: 'song-4',
    title: 'Acoustic Sunrise',
    artist: 'Clara Delacroix',
    artistId: 'artist-4',
    album: 'Bois & Cordes',
    albumId: 'album-4',
    coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
    audioUrl: 'https://cdn.freesound.org/previews/457/457442_5674468-lq.mp3',
    duration: 178,
    genre: 'Acoustic',
    bpm: 92,
    releaseYear: 2024,
    plays: 640200,
    liked: true,
    synthPreset: 'acoustic',
    lyrics: [
      { time: 0, text: '♪ (Arpège de guitare folk)' },
      { time: 15, text: 'Le soleil s’éveille sur la vallée' },
      { time: 35, text: 'Les premiers rayons réchauffent la rosée' }
    ]
  },
  {
    id: 'song-5',
    title: 'Afro Beat Ascension',
    artist: 'Malik & The Groove Tribe',
    artistId: 'artist-5',
    album: 'Solar Frequency',
    albumId: 'album-5',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    audioUrl: 'https://cdn.freesound.org/previews/612/612627_5674468-lq.mp3',
    duration: 198,
    genre: 'Afrobeats',
    bpm: 126,
    releaseYear: 2025,
    plays: 2450800,
    liked: true,
    synthPreset: 'house',
    lyrics: [
      { time: 0, text: '♪ (Cuivres chaleureux et percussions entraînantes)' },
      { time: 12, text: 'Feel the rhythm moving through the floor' },
      { time: 28, text: 'Let the rhythm take you higher' }
    ]
  },
  {
    id: 'song-6',
    title: 'Golden Sunset Soul',
    artist: 'Elena Vance',
    artistId: 'artist-6',
    album: 'Velvet Horizon',
    albumId: 'album-6',
    coverUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    audioUrl: 'https://cdn.freesound.org/previews/563/563821_11861866-lq.mp3',
    duration: 175,
    genre: 'Neo-Soul',
    bpm: 88,
    releaseYear: 2024,
    plays: 3120000,
    liked: true,
    synthPreset: 'lofi',
    lyrics: [
      { time: 0, text: '♪ (Piano Rhodes feutré et basse veloutée)' },
      { time: 14, text: 'The evening light paints the room in gold' },
      { time: 30, text: 'Every melody tells a story untold' }
    ]
  }
];

export const INITIAL_ARTISTS: Artist[] = [
  {
    id: 'artist-1',
    name: 'Neon Mirage',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
    bio: 'Pionnier de la scène Synthwave et Retro Electro internationale, réputé pour ses paysages sonores analogiques futuristes.',
    monthlyListeners: 1845200,
    genres: ['Synthwave', 'Retrowave', 'Electronic'],
    topSongIds: ['song-1'],
    emoji: '⚡',
    category: 'electro',
    hits: ['Midnight Horizon', 'Cyber Dreams 2088', 'Neon Sky'],
    socials: {
      spotify: 'https://spotify.com',
      youtube: 'https://youtube.com',
      instagram: 'https://instagram.com'
    }
  },
  {
    id: 'artist-2',
    name: 'Lo-Fi Lounge',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80',
    bio: 'Collectif de producteurs spécialisés dans les beats détendus, ambiances café et sonorités vinyles pour l’étude et la relaxation.',
    monthlyListeners: 2890100,
    genres: ['Lo-Fi', 'Chillhop', 'Ambient'],
    topSongIds: ['song-2'],
    emoji: '☕',
    category: 'soul',
    hits: ['Rainy Coffee Shop', 'Late Night Study', 'Sunday Calm'],
    socials: {
      spotify: 'https://spotify.com',
      youtube: 'https://youtube.com'
    }
  },
  {
    id: 'artist-3',
    name: 'Aura Nova',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80',
    bio: 'DJ et compositrice mêlant house progressive, grooves percussifs et nappes électroniques immersives.',
    monthlyListeners: 1650000,
    genres: ['Deep House', 'Progressive', 'Club'],
    topSongIds: ['song-3'],
    emoji: '✨',
    category: 'electro',
    hits: ['Starlight Pulse', 'Deep Velocity', 'Echo Chamber'],
    socials: {
      spotify: 'https://spotify.com',
      youtube: 'https://youtube.com',
      instagram: 'https://instagram.com'
    }
  },
  {
    id: 'artist-4',
    name: 'Clara Delacroix',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80',
    bio: 'Autrice-compositrice aux arrangements acoustiques épurés, combinant guitare folk, violoncelle et poésie mélodique.',
    monthlyListeners: 940000,
    genres: ['Acoustic', 'Folk', 'Indie'],
    topSongIds: ['song-4'],
    emoji: '🎸',
    category: 'pop',
    hits: ['Acoustic Sunrise', 'Whispering Woods', 'Autumn Leaves'],
    socials: {
      spotify: 'https://spotify.com',
      youtube: 'https://youtube.com'
    }
  },
  {
    id: 'artist-5',
    name: 'Malik & The Groove Tribe',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80',
    bio: 'Fusion explosive d’Afrobeat contemporain, de funk et de rythmes percussifs à haute intensité.',
    monthlyListeners: 2450800,
    genres: ['Afrobeats', 'Afro-Funk', 'Groove'],
    topSongIds: ['song-5'],
    emoji: '🔥',
    category: 'afrobeat',
    hits: ['Afro Beat Ascension', 'Solar Frequency', 'Urban Groove'],
    socials: {
      instagram: 'https://instagram.com',
      spotify: 'https://spotify.com',
      youtube: 'https://youtube.com'
    }
  },
  {
    id: 'artist-6',
    name: 'Elena Vance',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
    bio: 'Voix expressive de la neo-soul et du jazz moderne, reconnue pour ses ballades captivantes et sa présence scénique.',
    monthlyListeners: 3120000,
    genres: ['Neo-Soul', 'R&B', 'Jazz'],
    topSongIds: ['song-6'],
    emoji: '👑',
    category: 'soul',
    hits: ['Golden Sunset Soul', 'Velvet Horizon', 'Midnight Whisper'],
    socials: {
      instagram: 'https://instagram.com',
      spotify: 'https://spotify.com',
      youtube: 'https://youtube.com'
    }
  }
];

export const INITIAL_ALBUMS: Album[] = [
  {
    id: 'album-1',
    title: 'Cyber Dreams 2088',
    artist: 'Neon Mirage',
    artistId: 'artist-1',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    year: 2025,
    songIds: ['song-1'],
    genre: 'Synthwave'
  },
  {
    id: 'album-2',
    title: 'Study & Chill Vol. 3',
    artist: 'Lo-Fi Lounge',
    artistId: 'artist-2',
    coverUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    year: 2024,
    songIds: ['song-2'],
    genre: 'Lo-Fi'
  },
  {
    id: 'album-3',
    title: 'Celestial Echoes',
    artist: 'Aura Nova',
    artistId: 'artist-3',
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    year: 2025,
    songIds: ['song-3'],
    genre: 'Deep House'
  },
  {
    id: 'album-4',
    title: 'Bois & Cordes',
    artist: 'Clara Delacroix',
    artistId: 'artist-4',
    coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
    year: 2024,
    songIds: ['song-4'],
    genre: 'Acoustic'
  },
  {
    id: 'album-5',
    title: 'Solar Frequency',
    artist: 'Malik & The Groove Tribe',
    artistId: 'artist-5',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    year: 2025,
    songIds: ['song-5'],
    genre: 'Afrobeats'
  },
  {
    id: 'album-6',
    title: 'Velvet Horizon',
    artist: 'Elena Vance',
    artistId: 'artist-6',
    coverUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    year: 2024,
    songIds: ['song-6'],
    genre: 'Neo-Soul'
  }
];

export const INITIAL_PLAYLISTS: Playlist[] = [
  {
    id: 'playlist-top-hits',
    title: 'Top Hits du Moment',
    description: 'Les titres les plus écoutés et plébiscités de la communauté MusicFlow en haute fidélité.',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    color: '#F59E0B',
    songIds: ['song-5', 'song-6', 'song-1', 'song-3'],
    createdAt: '2025-01-10',
    author: 'MusicFlow Editorial'
  },
  {
    id: 'playlist-chill-lounge',
    title: 'Chillout & Focus Lounge',
    description: 'Sélection apaisante de Lo-Fi, jazz feutré et acoustique pour travailler ou se détendre.',
    coverUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    color: '#10B981',
    songIds: ['song-2', 'song-4', 'song-6'],
    createdAt: '2025-01-15',
    author: 'MusicFlow Lounge'
  },
  {
    id: 'playlist-electro-drive',
    title: 'Electro & Synth Night',
    description: 'Immersion électronique avec beats futuristes, basses percutantes et synthétiseurs vintage.',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    color: '#6366F1',
    songIds: ['song-1', 'song-3', 'song-5'],
    createdAt: '2025-02-01',
    author: 'MusicFlow Electronic'
  },
  {
    id: 'playlist-acoustic-warmth',
    title: 'Acoustique & Voix Pures',
    description: 'Guitares boisées, voix authentiques et mélodies organiques en qualité studio.',
    coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
    color: '#F59E0B',
    songIds: ['song-4', 'song-6', 'song-2'],
    createdAt: '2025-02-12',
    author: 'MusicFlow Studio'
  }
];

export const GENRES_LIST = [
  { id: 'all', label: 'Tous les genres' },
  { id: 'Afrobeats', label: 'Afrobeats & Groove' },
  { id: 'Synthwave', label: 'Synthwave & Electro' },
  { id: 'Lo-Fi', label: 'Lo-Fi & Chill' },
  { id: 'Neo-Soul', label: 'Neo-Soul & Jazz' },
  { id: 'Deep House', label: 'Deep House & Club' },
  { id: 'Acoustic', label: 'Acoustique & Folk' },
];
