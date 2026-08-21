-- ==========================================================
-- BASE DE DONNÉES - LECTEUR DE MUSIQUE (PostgreSQL 16)
-- ==========================================================

-- Extension requise pour gen_random_uuid() si PG < 13
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. TABLE users
CREATE TABLE IF NOT EXISTS users (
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
    
    -- Statistiques & Audit
    total_listening_time INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false
);

-- 2. TABLE artists
CREATE TABLE IF NOT EXISTS artists (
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
CREATE TABLE IF NOT EXISTS genres (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(60) UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. TABLE albums
CREATE TABLE IF NOT EXISTS albums (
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
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. TABLE songs
CREATE TABLE IF NOT EXISTS songs (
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
    disc_number INTEGER DEFAULT 1,
    genre VARCHAR(50),
    bpm INTEGER,
    key_signature VARCHAR(10),
    bitrate INTEGER DEFAULT 320,
    file_format VARCHAR(10) DEFAULT 'mp3',
    file_size_bytes BIGINT DEFAULT 0,
    lyrics JSONB,
    is_explicit BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    plays_count BIGINT DEFAULT 0,
    likes_count BIGINT DEFAULT 0,
    shares_count BIGINT DEFAULT 0,
    download_count BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLE playlists
CREATE TABLE IF NOT EXISTS playlists (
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
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. TABLE playlist_songs (Association N-N ordonnée)
CREATE TABLE IF NOT EXISTS playlist_songs (
    playlist_id UUID REFERENCES playlists(id) ON DELETE CASCADE,
    song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    added_by UUID REFERENCES users(id) ON DELETE SET NULL,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (playlist_id, song_id)
);

-- 8. TABLE favorites
CREATE TABLE IF NOT EXISTS favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    entity_type VARCHAR(20) NOT NULL CHECK (entity_type IN ('song', 'album', 'playlist', 'artist')),
    entity_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, entity_type, entity_id)
);

-- 9. TABLE listen_history
CREATE TABLE IF NOT EXISTS listen_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
    listened_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    duration_listened_seconds INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT false,
    device_type VARCHAR(50),
    ip_address VARCHAR(45)
);

-- 10. TABLE user_follows
CREATE TABLE IF NOT EXISTS user_follows (
    follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
    followed_id UUID NOT NULL,
    followed_type VARCHAR(20) NOT NULL CHECK (followed_type IN ('user', 'artist')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, followed_id, followed_type)
);

-- 11. TABLE queue (File d'attente utilisateur)
CREATE TABLE IF NOT EXISTS queue (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    song_id UUID REFERENCES songs(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    is_current BOOLEAN DEFAULT false,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- INDEX DE PERFORMANCE
-- ==========================================================
CREATE INDEX IF NOT EXISTS idx_songs_artist ON songs(artist_id);
CREATE INDEX IF NOT EXISTS idx_songs_album ON songs(album_id);
CREATE INDEX IF NOT EXISTS idx_songs_genre ON songs(genre);
CREATE INDEX IF NOT EXISTS idx_songs_plays ON songs(plays_count DESC);
CREATE INDEX IF NOT EXISTS idx_playlist_songs_playlist ON playlist_songs(playlist_id, position);
CREATE INDEX IF NOT EXISTS idx_history_user_date ON listen_history(user_id, listened_at DESC);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id, entity_type);
CREATE INDEX IF NOT EXISTS idx_queue_user_position ON queue(user_id, position);

-- ==========================================================
-- VUES D'ANALYTIQUE & REQUÊTES OPTIMISÉES
-- ==========================================================
CREATE OR REPLACE VIEW v_popular_songs AS
SELECT 
    s.id,
    s.title,
    s.artist_name,
    s.album_title,
    s.duration_seconds,
    s.plays_count,
    s.likes_count,
    s.cover_image_url
FROM songs s
WHERE s.is_active = true
ORDER BY s.plays_count DESC;

CREATE OR REPLACE VIEW v_playlist_details AS
SELECT 
    p.id AS playlist_id,
    p.title,
    p.description,
    p.cover_image_url,
    p.is_public,
    u.username AS owner_name,
    COUNT(ps.song_id) AS track_count,
    COALESCE(SUM(s.duration_seconds), 0) AS total_duration_seconds
FROM playlists p
JOIN users u ON p.user_id = u.id
LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id
LEFT JOIN songs s ON ps.song_id = s.id
GROUP BY p.id, u.username;
