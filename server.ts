import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory persistent state mirroring PostgreSQL schema
const mockUsers: Array<{
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  role: string;
  subscriptionPlan: string;
  preferredTheme: string;
  preferredLanguage: string;
  volumePreference: number;
  totalListeningTime: number;
  token: string;
}> = [
  {
    id: 'user-default-1',
    username: 'Melophile',
    email: 'user@streamsound.io',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'user',
    subscriptionPlan: 'Hi-Fi Lossless',
    preferredTheme: 'dark',
    preferredLanguage: 'fr',
    volumePreference: 80,
    totalListeningTime: 14280,
    token: 'jwt-session-token-live-2025'
  }
];

const mockArtists = [
  {
    id: 'artist-1',
    name: 'Neon Mirage',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
    bio: 'Pionnier de la scène Synthwave et Retro Electro parisienne.',
    monthlyListeners: 1845200,
    country: 'France',
    debutYear: 2018
  },
  {
    id: 'artist-2',
    name: 'Lo-Fi Lounge',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80',
    bio: 'Collectif de beatmakers spécialisés dans les ambiances douces et feutrées.',
    monthlyListeners: 3420000,
    country: 'Canada',
    debutYear: 2020
  }
];

let mockSongs = [
  {
    id: 'song-1',
    title: 'Midnight Horizon',
    artistId: 'artist-1',
    artistName: 'Neon Mirage',
    albumTitle: 'Cyber Dreams 2088',
    durationSeconds: 184,
    audioFilePath: 'https://cdn.freesound.org/previews/612/612627_5674468-lq.mp3',
    coverImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    genre: 'Synthwave',
    bpm: 120,
    bitrate: 320,
    playsCount: 1420500,
    likesCount: 94200,
    isExplicit: false,
    isActive: true
  },
  {
    id: 'song-2',
    title: 'Rainy Coffee Shop',
    artistId: 'artist-2',
    artistName: 'Lo-Fi Lounge',
    albumTitle: 'Study & Chill Vol. 3',
    durationSeconds: 152,
    audioFilePath: 'https://cdn.freesound.org/previews/563/563821_11861866-lq.mp3',
    coverImageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    genre: 'Lo-Fi',
    bpm: 78,
    bitrate: 320,
    playsCount: 2890100,
    likesCount: 145000,
    isExplicit: false,
    isActive: true
  },
  {
    id: 'song-3',
    title: 'Starlight Pulse',
    artistId: 'artist-3',
    artistName: 'Aura Nova',
    albumTitle: 'Celestial Echoes',
    durationSeconds: 210,
    audioFilePath: 'https://cdn.freesound.org/previews/615/615560_5674468-lq.mp3',
    coverImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    genre: 'Deep House',
    bpm: 124,
    bitrate: 320,
    playsCount: 875000,
    likesCount: 52300,
    isExplicit: false,
    isActive: true
  }
];

let mockPlaylists = [
  {
    id: 'playlist-top-hits',
    userId: 'user-default-1',
    title: 'Top Hits 2025',
    description: 'Les plus grands succès du moment en qualité Lossless.',
    coverImageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    isPublic: true,
    songIds: ['song-1', 'song-2', 'song-3'],
    playsCount: 450120,
    followersCount: 12400
  },
  {
    id: 'playlist-chill-lofi',
    userId: 'user-default-1',
    title: 'Chill Lofi & Coffee Beats',
    description: 'Rythmes feutrés et mélodies décontractées pour la concentration.',
    coverImageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    isPublic: true,
    songIds: ['song-2'],
    playsCount: 890300,
    followersCount: 38200
  }
];

const mockFavorites: Array<{ userId: string; entityType: string; entityId: string }> = [
  { userId: 'user-default-1', entityType: 'song', entityId: 'song-1' },
  { userId: 'user-default-1', entityType: 'song', entityId: 'song-2' }
];

const mockHistory: Array<{ id: string; userId: string; songId: string; listenedAt: string; durationListened: number }> = [
  { id: 'hist-1', userId: 'user-default-1', songId: 'song-1', listenedAt: new Date().toISOString(), durationListened: 184 }
];

// Health endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'StreamSound Audio Backend & API',
    database: 'PostgreSQL 16 Compatible (Mock Engine)',
    version: '1.2.0',
    timestamp: new Date().toISOString()
  });
});

// Authentication endpoints
app.post('/api/auth/register', (req: Request, res: Response) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Tous les champs sont requis.' });
  }

  const existing = mockUsers.find(u => u.email === email);
  if (existing) {
    return res.status(409).json({ error: 'Cet email est déjà enregistré.' });
  }

  const newUser = {
    id: `user-${Date.now()}`,
    username,
    email,
    avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(username)}`,
    role: 'user',
    subscriptionPlan: 'Premium Hi-Fi',
    preferredTheme: 'dark',
    preferredLanguage: 'fr',
    volumePreference: 70,
    totalListeningTime: 0,
    token: `jwt-token-${Date.now()}`
  };

  mockUsers.push(newUser);
  res.status(201).json({ success: true, data: { user: newUser, token: newUser.token } });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email et mot de passe requis.' });
  }

  let user = mockUsers.find(u => u.email === email);
  if (!user) {
    user = {
      id: `user-${Date.now()}`,
      username: email.split('@')[0],
      email,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      role: 'user',
      subscriptionPlan: 'Premium Hi-Fi',
      preferredTheme: 'dark',
      preferredLanguage: 'fr',
      volumePreference: 70,
      totalListeningTime: 0,
      token: `jwt-token-${Date.now()}`
    };
    mockUsers.push(user);
  }

  res.json({ success: true, data: { user, token: user.token } });
});

app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Non authentifié.' });
  }
  const token = authHeader.replace('Bearer ', '');
  const user = mockUsers.find(u => u.token === token) || mockUsers[0];
  res.json({ success: true, data: user });
});

// Songs Catalog Endpoints
app.get('/api/songs', (req: Request, res: Response) => {
  const { genre, search } = req.query;
  let results = [...mockSongs];
  if (genre && genre !== 'all') {
    results = results.filter(s => s.genre.toLowerCase() === String(genre).toLowerCase());
  }
  if (search) {
    const q = String(search).toLowerCase();
    results = results.filter(s => s.title.toLowerCase().includes(q) || s.artistName.toLowerCase().includes(q));
  }
  res.json({ success: true, total: results.length, data: results });
});

app.get('/api/songs/:id', (req: Request, res: Response) => {
  const song = mockSongs.find(s => s.id === req.params.id);
  if (!song) {
    return res.status(404).json({ error: 'Morceau non trouvé' });
  }
  res.json({ success: true, data: song });
});

app.post('/api/songs', (req: Request, res: Response) => {
  const { title, artistName, durationSeconds, genre, audioFilePath, coverImageUrl } = req.body;
  if (!title || !artistName || !audioFilePath) {
    return res.status(400).json({ error: 'Titre, artiste et fichier audio obligatoires.' });
  }

  const newSong = {
    id: `song-${Date.now()}`,
    title,
    artistId: `artist-${Date.now()}`,
    artistName,
    albumTitle: req.body.albumTitle || 'Single',
    durationSeconds: Number(durationSeconds) || 180,
    audioFilePath,
    coverImageUrl: coverImageUrl || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    genre: genre || 'Electronic',
    bpm: Number(req.body.bpm) || 120,
    bitrate: 320,
    playsCount: 0,
    likesCount: 0,
    isExplicit: false,
    isActive: true
  };

  mockSongs.unshift(newSong);
  res.status(201).json({ success: true, data: newSong });
});

// Playlists Endpoints
app.get('/api/playlists', (req: Request, res: Response) => {
  res.json({ success: true, total: mockPlaylists.length, data: mockPlaylists });
});

app.post('/api/playlists', (req: Request, res: Response) => {
  const { title, description, coverImageUrl, isPublic, songIds } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Le titre de la playlist est obligatoire.' });
  }

  const newPlaylist = {
    id: `playlist-${Date.now()}`,
    userId: 'user-default-1',
    title,
    description: description || '',
    coverImageUrl: coverImageUrl || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    isPublic: isPublic !== false,
    songIds: Array.isArray(songIds) ? songIds : [],
    playsCount: 0,
    followersCount: 0
  };

  mockPlaylists.push(newPlaylist);
  res.status(201).json({ success: true, data: newPlaylist });
});

// Favorites & Likes
app.get('/api/favorites', (req: Request, res: Response) => {
  res.json({ success: true, data: mockFavorites });
});

app.post('/api/favorites/toggle', (req: Request, res: Response) => {
  const { entityType, entityId } = req.body;
  if (!entityType || !entityId) {
    return res.status(400).json({ error: 'Type et ID de l\'entité requis.' });
  }

  const index = mockFavorites.findIndex(f => f.entityType === entityType && f.entityId === entityId);
  let isLiked = false;
  if (index >= 0) {
    mockFavorites.splice(index, 1);
    isLiked = false;
  } else {
    mockFavorites.push({ userId: 'user-default-1', entityType, entityId });
    isLiked = true;
  }

  res.json({ success: true, liked: isLiked, totalFavorites: mockFavorites.length });
});

// Listening History
app.get('/api/history', (req: Request, res: Response) => {
  res.json({ success: true, data: mockHistory });
});

app.post('/api/history', (req: Request, res: Response) => {
  const { songId, durationListened } = req.body;
  if (!songId) {
    return res.status(400).json({ error: 'songId requis' });
  }

  const record = {
    id: `hist-${Date.now()}`,
    userId: 'user-default-1',
    songId,
    listenedAt: new Date().toISOString(),
    durationListened: Number(durationListened) || 0
  };

  mockHistory.unshift(record);
  res.status(201).json({ success: true, data: record });
});

// Artists Endpoints
app.get('/api/artists', (req: Request, res: Response) => {
  res.json({ success: true, data: mockArtists });
});

// Streaming specs and metrics
app.get('/api/streaming/stats', (req: Request, res: Response) => {
  res.json({
    activeStreams: 1420,
    audioBitrate: '320 kbps (Lossless FLAC ready)',
    cacheHitRatio: '98.4%',
    bufferSize: '1024 KB',
    cdnLatencyMs: 14,
    status: 'Operational',
    databaseConnection: 'Connected (PostgreSQL Pool)'
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Music Player Server listening on port ${PORT}`);
  });
}

startServer();

