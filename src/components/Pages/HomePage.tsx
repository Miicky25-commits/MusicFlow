import React from 'react';
import { Song, Playlist, Artist } from '../../types';
import { Play, Heart, Flame, Sparkles, Disc, Radio, Clock } from 'lucide-react';

interface HomePageProps {
  songs: Song[];
  playlists: Playlist[];
  artists: Artist[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onSelectPlaylist: (id: string) => void;
  onSelectArtist: (id: string) => void;
  onToggleLike: (songId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  songs,
  playlists,
  artists,
  currentSong,
  isPlaying,
  onPlaySong,
  onSelectPlaylist,
  onSelectArtist,
  onToggleLike
}) => {
  const featuredSong = songs[0];
  const recentlyPlayed = songs.slice(0, 6);
  const topCharts = songs.slice(0, 5);

  return (
    <div className="p-6 sm:p-8 space-y-10 max-w-7xl mx-auto pb-32 animate-fade-in relative">
      {/* 1. HERO FEATURED BANNER - MUSICFLOW */}
      {featuredSong && (
        <div
          id="hero-featured-banner"
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900/90 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group"
        >
          {/* Subtle Ambient Background */}
          <div
            className="absolute inset-0 opacity-15 filter blur-3xl scale-125 pointer-events-none"
            style={{
              backgroundImage: `url(${featuredSong.coverUrl})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }}
          />

          <div className="relative z-10 flex-1 space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-solid text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Titre En Vedette · Recommandation de la Semaine</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {featuredSong.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-lg">
              Par <span className="text-[var(--primary)] font-semibold">{featuredSong.artist}</span> • Album <span className="italic text-zinc-200">{featuredSong.album}</span>
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <button
                id="hero-play-featured-btn"
                onClick={() => onPlaySong(featuredSong)}
                className="btn-primary-solid"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{currentSong?.id === featuredSong.id && isPlaying ? 'En lecture...' : 'Écouter maintenant'}</span>
              </button>

              <button
                onClick={() => onToggleLike(featuredSong.id)}
                className={`p-3 rounded-full border bg-zinc-900 hover:bg-zinc-800 transition-colors ${
                  featuredSong.liked ? 'text-[var(--primary)] border-[var(--primary-border)]' : 'text-zinc-300 border-zinc-700'
                }`}
              >
                <Heart className={`w-5 h-5 ${featuredSong.liked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Album artwork */}
          <div className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 rounded-2xl overflow-hidden shadow-2xl shrink-0 border border-zinc-800 group-hover:scale-105 transition-transform duration-300">
            <img
              src={featuredSong.coverUrl}
              alt={featuredSong.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* 2. RECENTLY PLAYED QUICK GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-[var(--primary)]" /> Récemment écoutés
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {recentlyPlayed.map((song) => {
            const isCurrent = currentSong?.id === song.id;
            return (
              <div
                key={song.id}
                onClick={() => onPlaySong(song)}
                className={`group flex items-center gap-3.5 p-2.5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-800/80 border cursor-pointer transition-all ${
                  isCurrent ? 'ring-1 ring-[var(--primary)] bg-zinc-800 border-[var(--primary-border)]' : 'border-zinc-800/60'
                }`}
              >
                <img
                  src={song.coverUrl}
                  alt={song.title}
                  className="w-14 h-14 rounded-xl object-cover shadow shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate group-hover:text-[var(--primary)]">
                    {song.title}
                  </p>
                  <p className="text-xs text-zinc-400 truncate">{song.artist}</p>
                </div>
                <button
                  className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${
                    isCurrent && isPlaying
                      ? 'bg-[var(--primary)] text-white'
                      : 'bg-white text-black opacity-0 group-hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. FEATURED PLAYLISTS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Radio className="w-5 h-5 text-[var(--primary)]" /> Playlists & Sélections Recommandées
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              onClick={() => onSelectPlaylist(playlist.id)}
              className="card-solid group cursor-pointer"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3 shadow-lg border border-zinc-800">
                <img
                  src={playlist.coverUrl}
                  alt={playlist.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
                  <button className="w-10 h-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-current translate-x-0.5" />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-white text-sm truncate group-hover:text-[var(--primary)]">
                {playlist.title}
              </h3>
              <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
                {playlist.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. TOP CHARTS & TRENDING ARTISTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Charts (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-[var(--primary)]" /> Top Hits MusicFlow
            </h2>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-3 divide-y divide-zinc-800/50">
            {topCharts.map((song, idx) => {
              const isCurrent = currentSong?.id === song.id;
              return (
                <div
                  key={song.id}
                  className={`flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800/50 transition-colors group cursor-pointer ${
                    isCurrent ? 'bg-zinc-800/80' : ''
                  }`}
                  onClick={() => onPlaySong(song)}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span className="w-6 text-sm font-bold text-zinc-500 text-center font-mono group-hover:text-[var(--primary)]">
                      {idx + 1}
                    </span>
                    <img
                      src={song.coverUrl}
                      alt={song.title}
                      className="w-11 h-11 rounded-lg object-cover shadow shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate group-hover:text-[var(--primary)]">
                        {song.title}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">{song.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                    <span className="hidden sm:inline text-zinc-400">
                      {song.plays ? `${(song.plays / 1000).toFixed(0)}k écoutes` : ''}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(song.id);
                      }}
                      className={`p-1.5 rounded-full hover:bg-zinc-700 ${
                        song.liked ? 'text-[var(--primary)]' : 'text-zinc-500 hover:text-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${song.liked ? 'fill-current' : ''}`} />
                    </button>
                    <span className="w-10 text-right">
                      {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trending Artists (1 col) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Disc className="w-5 h-5 text-[var(--primary)]" /> Artistes Populaires
            </h2>
          </div>

          <div className="space-y-3">
            {artists.map((artist) => (
              <div
                key={artist.id}
                onClick={() => onSelectArtist(artist.id)}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-zinc-900/40 hover:bg-zinc-800/70 border border-zinc-800/60 cursor-pointer group transition-colors"
              >
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-12 h-12 rounded-full object-cover shadow border border-zinc-700 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate group-hover:text-[var(--primary)]">
                    {artist.name}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {(artist.monthlyListeners / 1000000).toFixed(1)}M auditeurs/mois
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
