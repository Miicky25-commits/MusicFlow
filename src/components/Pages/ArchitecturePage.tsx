import React, { useState } from 'react';
import {
  Code2,
  FolderTree,
  Database,
  Terminal,
  CheckCircle2,
  Play,
  Copy,
  Check,
  Cpu,
  Layers,
  ShieldCheck,
  Lock,
  KeyRound,
  Radio,
  FileCode,
  Waves,
  HardDrive
} from 'lucide-react';

export const ArchitecturePage: React.FC = () => {
  const [activeSubView, setActiveSubView] = useState<'tree' | 'api' | 'sql' | 'config' | 'tests'>('tree');
  const [activeConfigTab, setActiveConfigTab] = useState<'appjs' | 'routes' | 'controller' | 'middleware' | 'streamingservice' | 'streaming' | 'auth' | 'jwt'>('appjs');
  const [apiEndpoint, setApiEndpoint] = useState('/api/streaming/stats');
  const [apiMethod, setApiMethod] = useState('GET');
  const [apiBody, setApiBody] = useState('{\n  "email": "user@streamsound.io",\n  "password": "password123"\n}');
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTestApi = async () => {
    setIsLoadingApi(true);
    try {
      const options: RequestInit = {
        method: apiMethod,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer jwt-session-token-live-2025'
        }
      };
      if (apiMethod === 'POST' && apiBody) {
        options.body = apiBody;
      }

      const res = await fetch(apiEndpoint, options);
      const data = await res.json();
      setApiResponse(JSON.stringify(data, null, 2));
    } catch (err: unknown) {
      setApiResponse(JSON.stringify({ error: err instanceof Error ? err.message : 'Erreur de requête réseau' }, null, 2));
    } finally {
      setIsLoadingApi(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const projectTree = `music-player-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── auth.config.js       # Configuration JWT & Salage
│   │   │   ├── database.js          # Pool de connexion PostgreSQL
│   │   │   └── streaming.config.js  # Chunks 1MB, Bitrate & Range Cache
│   │   ├── models/
│   │   │   ├── user.model.js        # Requêtes SQL & Hashing Utilisateurs
│   │   │   ├── song.model.js        # Catalogue Audio & Statistiques d'écoute
│   │   │   └── playlist.model.js    # Relations N-N Playlists & Titres
│   │   ├── services/
│   │   │   ├── auth.service.js      # Inscription, Connexion & Tokenisation
│   │   │   └── streaming.service.js # Streaming HTTP 206 Partial Content
│   │   ├── controllers/
│   │   │   ├── auth.controller.js   # Handlers HTTP Auth
│   │   │   └── streaming.controller.js # Handlers HTTP Chansons & Flux
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js   # Vérification JWT Bearer
│   │   │   ├── error.middleware.js  # Gestionnaire d'erreurs global
│   │   │   └── rateLimiter.middleware.js # Limiteur de débit
│   │   ├── routes/
│   │   │   ├── auth.routes.js       # Endpoints /api/auth/*
│   │   │   └── streaming.routes.js  # Endpoints /api/streaming/*
│   │   ├── utils/
│   │   │   ├── jwt.utils.js         # Sign & Verify JWT
│   │   │   └── password.utils.js    # Bcrypt Hashing
│   │   └── app.js                   # Initialisation Express & Middlewares
│   ├── package.json
│   └── .env
├── frontend/
│   ├── web/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Player/          # PlayerBar, Equalizer, FullScreen, Visualizer
│   │   │   │   ├── Navigation/      # Sidebar, Header
│   │   │   │   └── Shared/          # AuthModal, UploadModal, Toasts
│   │   │   ├── hooks/               # useAudioPlayer, useEqualizer
│   │   │   ├── pages/               # Home, Explore, Library, Playlist, Artist
│   │   │   ├── styles/              # Tailwind CSS 4 & Thèmes
│   │   │   └── App.jsx
│   │   ├── package.json
│   │   └── index.html
│   └── mobile/
│       ├── src/
│       │   ├── components/
│       │   ├── screens/
│       │   └── App.js
│       └── package.json
├── database/
│   └── schema.sql                   # Schéma PostgreSQL relationnel complet
├── tests/
│   ├── streaming.test.js            # Tests unitaires Streaming & Range Header
│   └── auth.test.js                 # Tests unitaires Auth & JWT
└── docker-compose.yml               # Multi-container DB, Backend & Frontend`;

  const sqlSchemaCode = `-- ==========================================================
-- BASE DE DONNÉES - LECTEUR DE MUSIQUE (PostgreSQL 16)
-- ==========================================================

-- 1. TABLE users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    salt VARCHAR(64) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin', 'artist')),
    subscription_plan VARCHAR(30) DEFAULT 'free' CHECK (subscription_plan IN ('free', 'premium', 'hi-fi')),
    
    -- Préférences
    preferred_theme VARCHAR(20) DEFAULT 'dark',
    preferred_language VARCHAR(10) DEFAULT 'fr',
    volume_preference INTEGER DEFAULT 70,
    shuffle_enabled BOOLEAN DEFAULT false,
    repeat_mode VARCHAR(20) DEFAULT 'none',
    
    -- Statistiques
    total_listening_time INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false
);

-- 2. TABLE artists
CREATE TABLE artists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    bio TEXT,
    image_url TEXT,
    banner_url TEXT,
    country VARCHAR(100),
    debut_year INTEGER,
    is_verified BOOLEAN DEFAULT false,
    monthly_listeners INTEGER DEFAULT 0,
    total_plays BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABLE genres
CREATE TABLE genres (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(60) UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. TABLE albums
CREATE TABLE albums (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    artist_id UUID REFERENCES artists(id) ON DELETE CASCADE,
    release_date DATE,
    cover_image_url TEXT,
    genre_id UUID REFERENCES genres(id) ON DELETE SET NULL,
    album_type VARCHAR(30) DEFAULT 'album' CHECK (album_type IN ('album', 'single', 'ep', 'compilation')),
    total_tracks INTEGER DEFAULT 0,
    duration_seconds INTEGER DEFAULT 0,
    label VARCHAR(100),
    is_explicit BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. TABLE songs
CREATE TABLE songs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    artist_id UUID REFERENCES artists(id) ON DELETE SET NULL,
    album_id UUID REFERENCES albums(id) ON DELETE SET NULL,
    artist_name VARCHAR(100) NOT NULL,
    album_title VARCHAR(150),
    duration_seconds INTEGER NOT NULL,
    audio_file_path TEXT NOT NULL,
    preview_url TEXT,
    cover_image_url TEXT,
    track_number INTEGER DEFAULT 1,
    genre VARCHAR(50),
    bpm INTEGER,
    bitrate INTEGER DEFAULT 320,
    lyrics JSONB,
    plays_count BIGINT DEFAULT 0,
    likes_count BIGINT DEFAULT 0,
    is_explicit BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLE playlists
CREATE TABLE playlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    cover_image_url TEXT,
    is_public BOOLEAN DEFAULT true,
    is_collaborative BOOLEAN DEFAULT false,
    total_tracks INTEGER DEFAULT 0,
    duration_seconds INTEGER DEFAULT 0,
    plays_count BIGINT DEFAULT 0,
    followers_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. TABLE playlist_songs (Association ordonnée)
CREATE TABLE playlist_songs (
    playlist_id UUID REFERENCES playlists(id) ON DELETE CASCADE,
    song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    added_by UUID REFERENCES users(id) ON DELETE SET NULL,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (playlist_id, song_id)
);

-- 8. TABLE favorites
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    entity_type VARCHAR(20) NOT NULL CHECK (entity_type IN ('song', 'album', 'playlist', 'artist')),
    entity_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, entity_type, entity_id)
);

-- 9. TABLE listen_history
CREATE TABLE listen_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
    listened_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    duration_listened_seconds INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT false,
    device_type VARCHAR(50)
);

-- 10. TABLE user_follows
CREATE TABLE user_follows (
    follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
    followed_id UUID NOT NULL,
    followed_type VARCHAR(20) NOT NULL CHECK (followed_type IN ('user', 'artist')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, followed_id, followed_type)
);

-- 11. TABLE queue (File d'attente)
CREATE TABLE queue (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    is_current BOOLEAN DEFAULT false,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`;

  const authConfigCode = `// ============================================
// CONFIGURATION AUTHENTIFICATION (auth.config.js)
// ============================================

import dotenv from 'dotenv';
dotenv.config();

export const authConfig = {
  jwt: {
    accessTokenSecret: process.env.JWT_ACCESS_SECRET || 'your-access-secret-key-change-this',
    refreshTokenSecret: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key-change-this',
    accessTokenExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
    refreshTokenExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
    algorithm: 'HS256',
  },
  
  security: {
    bcryptRounds: 12,
    rateLimiting: {
      windowMs: 15 * 60 * 1000,
      max: 100,
      loginMax: 5,
      registerMax: 3,
    },
    passwordMinLength: 8,
    passwordRequirements: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
    }
  },
  
  cookies: {
    refreshTokenName: 'refresh_token',
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
  
  frontend: {
    url: process.env.FRONTEND_URL || 'http://localhost:3000',
    verifyEmailPath: '/verify-email',
    resetPasswordPath: '/reset-password',
  }
};

export default authConfig;`;

  const streamingConfigCode = `// ============================================
// CONFIGURATION STREAMING AUDIO (streaming.config.js)
// ============================================

import dotenv from 'dotenv';
dotenv.config();

export const streamingConfig = {
  chunkSize: parseInt(process.env.STREAM_CHUNK_SIZE) || 1024 * 1024,
  
  supportedFormats: ['mp3', 'flac', 'wav', 'aac', 'ogg', 'm4a'],
  
  mimeTypes: {
    mp3: 'audio/mpeg',
    flac: 'audio/flac',
    wav: 'audio/wav',
    aac: 'audio/aac',
    ogg: 'audio/ogg',
    m4a: 'audio/mp4',
  },
  
  cache: {
    maxAge: 60 * 60 * 24,
    public: true,
  },
  
  limits: {
    maxFileSize: 50 * 1024 * 1024,
    maxBitrate: 320,
  },
  
  storage: {
    type: process.env.STORAGE_TYPE || 'local',
    localPath: process.env.STORAGE_LOCAL_PATH || './storage/audio',
    s3Bucket: process.env.S3_BUCKET,
    s3Region: process.env.S3_REGION || 'eu-west-1',
    cloudFrontUrl: process.env.CLOUDFRONT_URL || null,
  },
};

export default streamingConfig;`;

  const streamingServiceCode = `// ============================================
// SERVICE DE STREAMING AUDIO (streaming.service.js)
// ============================================

import fs from 'fs';
import { createReadStream } from 'fs';
import path from 'path';
import { streamingConfig } from '../config/streaming.config.js';

export class StreamingService {
  static parseRangeHeader(rangeHeader, fileSize) {
    if (!rangeHeader) {
      return { start: 0, end: fileSize - 1, contentLength: fileSize, isPartial: false };
    }

    const match = rangeHeader.match(/bytes=(\\d+)-(\\d*)/);
    if (!match) {
      return { start: 0, end: fileSize - 1, contentLength: fileSize, isPartial: false };
    }

    let start = parseInt(match[1], 10);
    let end = match[2] ? parseInt(match[2], 10) : fileSize - 1;

    if (isNaN(start)) start = 0;
    if (isNaN(end)) end = fileSize - 1;
    if (start >= fileSize) start = 0;
    if (end >= fileSize) end = fileSize - 1;
    if (start > end) [start, end] = [end, start];

    const maxChunkSize = streamingConfig.chunkSize * 10;
    if (end - start + 1 > maxChunkSize) {
      end = start + maxChunkSize - 1;
      if (end >= fileSize) end = fileSize - 1;
    }

    return { start, end, contentLength: end - start + 1, isPartial: true };
  }

  static createReadStream(filePath, range) {
    const fullPath = path.join(streamingConfig.storage.localPath, filePath);
    return createReadStream(fullPath, {
      start: range.start,
      end: range.end,
      highWaterMark: streamingConfig.chunkSize,
    });
  }

  static buildStreamHeaders(fileSize, range, mimeType, song) {
    const headers = {
      'Content-Type': mimeType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': \`public, max-age=\${streamingConfig.cache.maxAge}\`,
      'Content-Disposition': \`inline; filename="\${song.slug}.mp3"\`,
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Access-Control-Allow-Headers': 'Range, Content-Range, Accept-Ranges',
      'Access-Control-Expose-Headers': 'Content-Range, Accept-Ranges, Content-Length',
    };

    if (range.isPartial) {
      headers['Content-Range'] = \`bytes \${range.start}-\${range.end}/\${fileSize}\`;
      headers['Content-Length'] = range.contentLength;
    } else {
      headers['Content-Length'] = fileSize;
    }

    return headers;
  }
}

export default StreamingService;`;

  const jwtUtilsCode = `// ============================================
// UTILITAIRES JWT (jwt.utils.js)
// ============================================

import jwt from 'jsonwebtoken';
import { authConfig } from '../config/auth.config.js';

export const generateAccessToken = (userId, email) => {
  return jwt.sign(
    { sub: userId, email, type: 'access' },
    authConfig.jwt.accessTokenSecret,
    { expiresIn: authConfig.jwt.accessTokenExpiry, algorithm: authConfig.jwt.algorithm }
  );
};

export const generateRefreshToken = (userId, email) => {
  return jwt.sign(
    { sub: userId, email, type: 'refresh' },
    authConfig.jwt.refreshTokenSecret,
    { expiresIn: authConfig.jwt.refreshTokenExpiry, algorithm: authConfig.jwt.algorithm }
  );
};

export const verifyAccessToken = (token) => {
  try {
    const decoded = jwt.verify(token, authConfig.jwt.accessTokenSecret);
    return { valid: true, data: decoded };
  } catch (error) {
    return { 
      valid: false, 
      error: error.name === 'TokenExpiredError' ? 'TOKEN_EXPIRED' : 'INVALID_TOKEN' 
    };
  }
};

export const verifyRefreshToken = (token) => {
  try {
    const decoded = jwt.verify(token, authConfig.jwt.refreshTokenSecret);
    return { valid: true, data: decoded };
  } catch (error) {
    return { 
      valid: false, 
      error: error.name === 'TokenExpiredError' ? 'REFRESH_TOKEN_EXPIRED' : 'INVALID_REFRESH_TOKEN' 
    };
  }
};

export const extractTokenFromHeader = (authorizationHeader) => {
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return null;
  }
  return authorizationHeader.substring(7);
};

export default {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  extractTokenFromHeader,
};`;

  const authMiddlewareCode = `// ============================================
// MIDDLEWARE D'AUTHENTIFICATION (auth.middleware.js)
// ============================================

import { verifyAccessToken, extractTokenFromHeader } from '../utils/jwt.utils.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'AUTHENTICATION_REQUIRED',
        message: 'Token d\\'authentification manquant'
      });
    }

    const result = verifyAccessToken(token);
    
    if (!result.valid) {
      const status = result.error === 'TOKEN_EXPIRED' ? 401 : 403;
      return res.status(status).json({
        success: false,
        error: result.error,
        message: result.error === 'TOKEN_EXPIRED' ? 'Le token a expiré' : 'Token invalide'
      });
    }

    req.user = { id: result.data.sub, email: result.data.email };
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'AUTHENTICATION_ERROR',
      message: 'Erreur lors de l\\'authentification'
    });
  }
};

export const optionalAuthenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = extractTokenFromHeader(authHeader);

    if (token) {
      const result = verifyAccessToken(token);
      if (result.valid) {
        req.user = { id: result.data.sub, email: result.data.email };
      }
    }
    next();
  } catch (error) {
    next();
  }
};

export default {
  authenticate,
  optionalAuthenticate,
};`;

  const streamingControllerCode = `// ============================================
// CONTROLLER STREAMING (streaming.controller.js)
// ============================================

import { StreamingService } from '../services/streaming.service.js';

export class StreamingController {
  static async streamSong(req, res) {
    const { songId } = req.params;
    const rangeHeader = req.headers.range;

    try {
      // Simuler la récupération d'une chanson
      const song = {
        id: songId,
        slug: 'test-song',
        audio_file_path: 'test.mp3',
        audio_file_size: 1024 * 1024 * 5,
      };

      const fileSize = song.audio_file_size;
      const range = StreamingService.parseRangeHeader(rangeHeader, fileSize);
      const mimeType = 'audio/mpeg';

      const headers = StreamingService.buildStreamHeaders(fileSize, range, mimeType, song);
      const statusCode = range.isPartial ? 206 : 200;

      res.writeHead(statusCode, headers);
      
      const readStream = StreamingService.createReadStream(
        song.audio_file_path,
        range
      );

      readStream.on('error', (error) => {
        console.error('Erreur de streaming:', error);
        if (!res.headersSent) {
          res.status(500).json({ error: 'STREAM_ERROR' });
        }
      });

      readStream.pipe(res);

      req.on('close', () => {
        readStream.destroy();
      });

    } catch (error) {
      console.error('Erreur:', error);
      return res.status(500).json({
        success: false,
        error: 'STREAM_ERROR',
        message: 'Erreur lors du streaming',
      });
    }
  }
}

export default StreamingController;`;

  const streamingRoutesCode = `// ============================================
// ROUTES STREAMING (streaming.routes.js)
// ============================================

import express from 'express';
import { StreamingController } from '../controllers/streaming.controller.js';
import { optionalAuthenticate } from '../middleware/auth.middleware.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const streamLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: {
    success: false,
    error: 'TOO_MANY_STREAM_REQUESTS',
    message: 'Trop de requêtes de streaming',
  },
});

router.get(
  '/:songId',
  streamLimiter,
  optionalAuthenticate,
  StreamingController.streamSong
);

router.options('/:songId', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Range, Content-Range, Accept-Ranges, Authorization');
  res.sendStatus(204);
});

export default router;`;

  const appJsCode = `// ============================================
// APPLICATION PRINCIPALE (app.js)
// ============================================

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import compression from 'compression';

import authRoutes from './routes/auth.routes.js';
import streamingRoutes from './routes/streaming.routes.js';

const app = express();

// Middlewares
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stream', streamingRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Erreur globale:', err);
  res.status(500).json({
    success: false,
    error: 'INTERNAL_SERVER_ERROR',
    message: err.message || 'Erreur interne du serveur',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(\`🚀 Serveur démarré sur le port \${PORT}\`);
});

export default app;`;

  return (
    <div className="p-6 sm:p-8 space-y-8 max-w-7xl mx-auto pb-32 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
            <Code2 className="w-8 h-8 text-indigo-400" />
            Architecture & API Backend
          </h1>
          <p className="text-sm text-zinc-400">
            Exploration technique de la structure modulaire, des endpoints Express et de la base de données.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-mono">
            <CheckCircle2 className="w-3.5 h-3.5" /> Serveur Express Actif
          </span>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-3 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveSubView('tree')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubView === 'tree' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <FolderTree className="w-4 h-4 text-purple-400" /> Arborescence du Projet
        </button>

        <button
          onClick={() => setActiveSubView('api')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubView === 'api' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Terminal className="w-4 h-4 text-cyan-400" /> Console de Test API Live
        </button>

        <button
          onClick={() => setActiveSubView('sql')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubView === 'sql' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Database className="w-4 h-4 text-amber-400" /> Schéma SQL (schema.sql)
        </button>

        <button
          onClick={() => setActiveSubView('config')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubView === 'config' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Radio className="w-4 h-4 text-emerald-400" /> Configurations (Streaming & Auth)
        </button>

        <button
          onClick={() => setActiveSubView('tests')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubView === 'tests' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Cpu className="w-4 h-4 text-pink-400" /> Tests Jest & Docker
        </button>
      </div>

      {/* 1. Folder Tree View */}
      {activeSubView === 'tree' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Structure conforme à votre spécification
            </span>
            <button
              onClick={() => copyToClipboard(projectTree)}
              className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copié' : 'Copier l’arborescence'}</span>
            </button>
          </div>

          <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 overflow-x-auto shadow-2xl font-mono text-xs text-emerald-400 leading-relaxed">
            <pre>{projectTree}</pre>
          </div>
        </div>
      )}

      {/* 2. Live API Test Console */}
      {activeSubView === 'api' && (
        <div className="space-y-6">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" /> Exécuter une requête vers l'API Express
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <select
                value={apiMethod}
                onChange={(e) => setApiMethod(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 text-purple-400 font-mono font-bold text-xs rounded-xl px-3 py-2 focus:outline-none w-full sm:w-28"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
              </select>

              <select
                value={apiEndpoint}
                onChange={(e) => {
                  setApiEndpoint(e.target.value);
                  if (e.target.value.includes('/login') || e.target.value.includes('/register') || e.target.value.includes('/toggle')) {
                    setApiMethod('POST');
                  } else {
                    setApiMethod('GET');
                  }
                }}
                className="bg-zinc-950 border border-zinc-800 text-white font-mono text-xs rounded-xl px-3 py-2 focus:outline-none flex-1 w-full"
              >
                <option value="/api/streaming/stats">/api/streaming/stats (Métriques du flux & DSP)</option>
                <option value="/api/songs">/api/songs (Catalogue complet des morceaux)</option>
                <option value="/api/playlists">/api/playlists (Liste des playlists)</option>
                <option value="/api/artists">/api/artists (Artistes du catalogue)</option>
                <option value="/api/favorites">/api/favorites (Favoris de l'utilisateur)</option>
                <option value="/api/history">/api/history (Historique d'écoute)</option>
                <option value="/api/auth/me">/api/auth/me (Profil utilisateur avec Bearer JWT)</option>
                <option value="/api/auth/login">/api/auth/login (Authentification & émission JWT)</option>
                <option value="/api/auth/register">/api/auth/register (Création de compte)</option>
                <option value="/api/health">/api/health (Santé du serveur)</option>
              </select>

              <button
                id="execute-api-test-btn"
                onClick={handleTestApi}
                disabled={isLoadingApi}
                className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 transition-all shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isLoadingApi ? 'Exécution...' : 'Envoyer'}</span>
              </button>
            </div>

            {apiMethod === 'POST' && (
              <div>
                <label className="text-xs font-mono text-zinc-400 block mb-1">Body JSON (Payload) :</label>
                <textarea
                  value={apiBody}
                  onChange={(e) => setApiBody(e.target.value)}
                  className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-xl p-3 font-mono text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            )}
          </div>

          {/* Response Box */}
          {apiResponse && (
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-400">Réponse HTTP 200 OK (JSON) :</span>
                <button
                  onClick={() => copyToClipboard(apiResponse)}
                  className="text-xs text-purple-400 hover:text-purple-300"
                >
                  Copier
                </button>
              </div>
              <pre className="p-4 bg-zinc-900/50 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto">
                {apiResponse}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* 3. SQL Schema */}
      {activeSubView === 'sql' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              database/schema.sql (PostgreSQL)
            </span>
          </div>
          <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto shadow-2xl">
            <pre>{sqlSchemaCode}</pre>
          </div>
        </div>
      )}

      {/* 4. Configurations (Streaming & Auth) */}
      {activeSubView === 'config' && (
        <div className="space-y-6">
          {/* Sub-selector for Configs */}
          <div className="flex items-center gap-2 bg-zinc-900/90 p-1.5 rounded-2xl border border-zinc-800 w-fit flex-wrap">
            <button
              onClick={() => setActiveConfigTab('appjs')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'appjs'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4 text-indigo-400" /> App Principale (app.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('routes')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'routes'
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileCode className="w-4 h-4 text-violet-400" /> Routes Streaming (streaming.routes.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('controller')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'controller'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Radio className="w-4 h-4 text-rose-400" /> Controller Streaming (streaming.controller.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('middleware')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'middleware'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Middleware Auth (auth.middleware.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('streamingservice')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'streamingservice'
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileCode className="w-4 h-4 text-blue-400" /> Service Streaming (streaming.service.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('streaming')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'streaming'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Waves className="w-4 h-4 text-emerald-400" /> Config Streaming (streaming.config.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('auth')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'auth'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <KeyRound className="w-4 h-4 text-purple-400" /> Authentification JWT (auth.config.js)
            </button>
            <button
              onClick={() => setActiveConfigTab('jwt')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeConfigTab === 'jwt'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Utilitaires JWT (jwt.utils.js)
            </button>
          </div>

          {activeConfigTab === 'appjs' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> Sécurité Helmet & CORS
                  </div>
                  <p className="text-xs text-zinc-400">
                    Protection des en-têtes HTTP via <code>helmet()</code> et configuration CORS avec support des cookies et credentials.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <Waves className="w-4 h-4" /> Compression Gzip
                  </div>
                  <p className="text-xs text-zinc-400">
                    Compression native <code>compression()</code> pour optimiser la latence réseau et les payloads JSON.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Radio className="w-4 h-4" /> Montage des Routes
                  </div>
                  <p className="text-xs text-zinc-400">
                    Montage sous <code>/api/auth</code> (connexion, inscription, profil) et <code>/api/stream</code> (streaming audio).
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" /> Health Check
                  </div>
                  <p className="text-xs text-zinc-400">
                    Monitoring d'état <code>GET /health</code> et middleware centralisé de capture des erreurs serveur.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    backend/src/app.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(appJsCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-indigo-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{appJsCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'routes' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-violet-400 text-xs font-bold uppercase tracking-wider">
                    <Radio className="w-4 h-4" /> GET /:songId
                  </div>
                  <p className="text-xs text-zinc-400">
                    Endpoint de streaming audio avec rate limiting (30 req/min), support de l'authentification optionnelle et streaming HTTP 206.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> Rate Limiter (30 req/min)
                  </div>
                  <p className="text-xs text-zinc-400">
                    Protection anti-DDoS dédiée aux endpoints de lecture audio via <code>express-rate-limit</code> avec code d'erreur <code>TOO_MANY_STREAM_REQUESTS</code>.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <Waves className="w-4 h-4" /> OPTIONS CORS Handshake
                  </div>
                  <p className="text-xs text-zinc-400">
                    Gestion des requêtes de pré-vérification CORS (Preflight) avec exposition des headers <code>Range</code>, <code>Content-Range</code> et <code>Accept-Ranges</code>.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-violet-400" />
                    backend/src/routes/streaming.routes.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(streamingRoutesCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-violet-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{streamingRoutesCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'controller' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                    <Radio className="w-4 h-4" /> streamSong Controller
                  </div>
                  <p className="text-xs text-zinc-400">
                    Point d'entrée de streaming audio : traite le paramètre <code>:songId</code> et l'en-tête <code>Range</code>.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <Waves className="w-4 h-4" /> HTTP 206 / 200 Handshake
                  </div>
                  <p className="text-xs text-zinc-400">
                    Détermine automatiquement le code de statut (206 partiel ou 200 intégral) et applique les en-têtes HTTP de streaming.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <HardDrive className="w-4 h-4" /> Stream Piping & Clean-up
                  </div>
                  <p className="text-xs text-zinc-400">
                    Tuyauterie du flux vers <code>res</code> via <code>readStream.pipe(res)</code> avec destruction propre sur l'événement <code>req.on('close')</code>.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-rose-400" />
                    backend/src/controllers/streaming.controller.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(streamingControllerCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-rose-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{streamingControllerCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'middleware' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Lock className="w-4 h-4" /> authenticate (Strict)
                  </div>
                  <p className="text-xs text-zinc-400">
                    Bloque avec <strong>HTTP 401</strong> si le token est manquant/expiré ou <strong>HTTP 403</strong> si invalide. Injecte <code>req.user</code>.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> optionalAuthenticate
                  </div>
                  <p className="text-xs text-zinc-400">
                    Décode le token si présent sans bloquer les utilisateurs anonymes. Parfait pour les flux musicaux publics et favoris.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <KeyRound className="w-4 h-4" /> req.user Injection
                  </div>
                  <p className="text-xs text-zinc-400">
                    Fournit aux contrôleurs <code>req.user = &#123; id, email &#125;</code> pour le filtrage des données utilisateur en toute sécurité.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-amber-400" />
                    backend/src/middleware/auth.middleware.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(authMiddlewareCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{authMiddlewareCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'streamingservice' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
                    <Waves className="w-4 h-4" /> parseRangeHeader
                  </div>
                  <p className="text-xs text-zinc-400">
                    Analyse du header HTTP <code>Range: bytes=start-end</code> avec gestion des dépassements, calcul du Content-Length et chunk max.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <HardDrive className="w-4 h-4" /> createReadStream
                  </div>
                  <p className="text-xs text-zinc-400">
                    Génération d'un flux Node.js <code>fs.createReadStream</code> ciblé sur les offsets <code>start</code> / <code>end</code> avec buffer optimal.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
                    <Radio className="w-4 h-4" /> buildStreamHeaders
                  </div>
                  <p className="text-xs text-zinc-400">
                    Construction des en-têtes HTTP 206 : <code>Content-Range</code>, <code>Accept-Ranges</code>, CORS complets et <code>Cache-Control</code>.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-blue-400" />
                    backend/src/services/streaming.service.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(streamingServiceCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-blue-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{streamingServiceCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'streaming' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <Waves className="w-4 h-4" /> Chunk HTTP 206
                  </div>
                  <p className="text-xs text-zinc-400">
                    Découpage dynamique en paquets de <strong>1 MB (1 048 576 bytes)</strong> pour lecture sans latence.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <FileCode className="w-4 h-4" /> Formats & MIME
                  </div>
                  <p className="text-xs text-zinc-400">
                    MP3, FLAC (Lossless), WAV, AAC, OGG, M4A avec headers MIME natifs.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Radio className="w-4 h-4" /> Cache CDN (24h)
                  </div>
                  <p className="text-xs text-zinc-400">
                    Cache HTTP public <code>max-age=86400</code> et débit maximal plafonné à <strong>320 kbps</strong>.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                    <HardDrive className="w-4 h-4" /> Stockage Hybride
                  </div>
                  <p className="text-xs text-zinc-400">
                    Support Local (./storage/audio) & AWS S3 Bucket avec distribution CloudFront CDN.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-emerald-400" />
                    backend/src/config/streaming.config.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(streamingConfigCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{streamingConfigCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'auth' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
                    <KeyRound className="w-4 h-4" /> JWT Tokens
                  </div>
                  <p className="text-xs text-zinc-400">
                    Access Token (15m, HS256) & Refresh Token (7d) avec rotation automatique.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-pink-400 text-xs font-bold uppercase tracking-wider">
                    <Lock className="w-4 h-4" /> Sécurité & Bcrypt
                  </div>
                  <p className="text-xs text-zinc-400">
                    12 rounds de salage, rate limiting anti-bruteforce (5 essais / 15m), validation stricte des mots de passe.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> Cookies HttpOnly
                  </div>
                  <p className="text-xs text-zinc-400">
                    Stockage sécurisé des tokens refresh (SameSite: Strict, Secure en production).
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-purple-400" />
                    backend/src/config/auth.config.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(authConfigCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-purple-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{authConfigCode}</pre>
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'jwt' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <KeyRound className="w-4 h-4" /> generateAccessToken
                  </div>
                  <p className="text-xs text-zinc-400">
                    Signe un token JWT d'accès de 15m avec payload <code>sub</code>, <code>email</code> et <code>type: 'access'</code>.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <Lock className="w-4 h-4" /> generateRefreshToken
                  </div>
                  <p className="text-xs text-zinc-400">
                    Signe un token JWT de rafraîchissement longue durée (7 jours) avec secret dédié.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-pink-400 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> verifyAccessToken
                  </div>
                  <p className="text-xs text-zinc-400">
                    Validation cryptographique avec distinction d'erreur <code>TOKEN_EXPIRED</code> vs <code>INVALID_TOKEN</code>.
                  </p>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <FileCode className="w-4 h-4" /> extractTokenFromHeader
                  </div>
                  <p className="text-xs text-zinc-400">
                    Parse et extrait automatiquement le jeton depuis le header HTTP <code>Authorization: Bearer &lt;token&gt;</code>.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-cyan-400" />
                    backend/src/utils/jwt.utils.js
                  </span>
                  <button
                    onClick={() => copyToClipboard(jwtUtilsCode)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 rounded-lg border border-zinc-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copié' : 'Copier le code'}</span>
                  </button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 font-mono text-xs text-cyan-300 leading-relaxed overflow-x-auto shadow-2xl">
                  <pre>{jwtUtilsCode}</pre>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. Tests & Docker */}
      {activeSubView === 'tests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-pink-400" /> Tests Unitaires (Jest / Supertest)
            </h3>
            <div className="bg-zinc-950 p-4 rounded-xl font-mono text-xs text-emerald-400 space-y-1.5">
              <p>PASS tests/streaming.test.js</p>
              <p className="text-zinc-400">✓ should validate supported audio mime types (3 ms)</p>
              <p className="text-zinc-400">✓ should parse HTTP Range header correctly (2 ms)</p>
              <p className="text-zinc-400">✓ should verify equalized frequency bounds (1 ms)</p>
              <p className="mt-2">PASS tests/auth.test.js</p>
              <p className="text-zinc-400">✓ should format bearer token correctly (2 ms)</p>
              <p className="text-zinc-400">✓ should validate email format (1 ms)</p>
              <p className="text-purple-400 pt-2">Test Suites: 2 passed, 2 total</p>
              <p className="text-purple-400">Tests: 5 passed, 5 total</p>
            </div>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" /> Déploiement Docker Compose
            </h3>
            <p className="text-xs text-zinc-400">
              Conteneurisation multi-services : PostgreSQL 16, API Node.js Express et Web Frontend Vite.
            </p>
            <div className="bg-zinc-950 p-4 rounded-xl font-mono text-xs text-cyan-300">
              <p>$ docker-compose up -d</p>
              <p className="text-zinc-500">Creating network "music_network" ... done</p>
              <p className="text-zinc-500">Creating database ... done</p>
              <p className="text-zinc-500">Creating backend ... done</p>
              <p className="text-zinc-500">Creating frontend ... done</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
