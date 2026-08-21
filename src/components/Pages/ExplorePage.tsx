import React, { useState } from 'react';
import { Song } from '../../types';
import { GENRES_LIST } from '../../data/musicData';
import { Play, Heart, Plus, Search, Filter, Sparkles } from 'lucide-react';

interface ExplorePageProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onAddToQueue: (song: Song) => void;
  onToggleLike: (songId: string) => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({
  songs,
  currentSong,
  isPlaying,
  onPlaySong,
  onAddToQueue,
  onToggleLike
}) => {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [searchFilter, setSearchFilter] = useState('');
  const [sortBy, setSortBy] = useState<'plays' | 'title' | 'duration' | 'bpm'>('plays');
  const [minBpm, setMinBpm] = useState<number>(60);

  const filteredSongs = songs
    .filter((s) => {
      const matchGenre = selectedGenre === 'all' || s.genre.toLowerCase() === selectedGenre.toLowerCase();
      const matchSearch =
        s.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
        s.artist.toLowerCase().includes(searchFilter.toLowerCase()) ||
        s.album.toLowerCase().includes(searchFilter.toLowerCase());
      const matchBpm = (s.bpm || 100) >= minBpm;
      return matchGenre && matchSearch && matchBpm;
    })
    .sort((a, b) => {
      if (sortBy === 'plays') return (b.plays || 0) - (a.plays || 0);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'duration') return b.duration - a.duration;
      if (sortBy === 'bpm') return (b.bpm || 0) - (a.bpm || 0);
      return 0;
    });

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="p-6 sm:p-8 space-y-8 max-w-7xl mx-auto pb-32 animate-fade-in">
      {/* Top Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
          <Sparkles className="w-7 h-7 text-[var(--primary)]" />
          Explorer & Découvrir
        </h1>
        <p className="text-sm text-zinc-400">
          Parcourez l'ensemble du catalogue par genre, tempo BPM, popularité et arrangements audio.
        </p>
      </div>

      {/* Genre Categories Carousels */}
      <div>
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
          Univers & Styles Musicaux
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {GENRES_LIST.map((g) => {
            const isSelected = selectedGenre.toLowerCase() === g.id.toLowerCase();
            return (
              <button
                key={g.id}
                onClick={() => setSelectedGenre(g.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-[var(--primary)] text-white shadow-md'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800/80'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Advanced Filters Bar */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filtrer les titres du catalogue..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* Filters Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* BPM Slider */}
          <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800 text-xs">
            <span className="text-zinc-400 font-mono">BPM min:</span>
            <input
              type="range"
              min="60"
              max="160"
              value={minBpm}
              onChange={(e) => setMinBpm(Number(e.target.value))}
              className="w-20 accent-[var(--primary)]"
            />
            <span className="text-[var(--primary)] font-bold font-mono w-7">{minBpm}</span>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800 text-xs">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-zinc-400">Trier par:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="plays" className="bg-zinc-900">Popularité</option>
              <option value="title" className="bg-zinc-900">Titre (A-Z)</option>
              <option value="duration" className="bg-zinc-900">Durée</option>
              <option value="bpm" className="bg-zinc-900">Tempo BPM</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-zinc-400 flex items-center justify-between">
        <span>{filteredSongs.length} titre(s) trouvé(s)</span>
        {selectedGenre !== 'all' && (
          <button
            onClick={() => setSelectedGenre('all')}
            className="text-[var(--primary)] hover:underline"
          >
            Réinitialiser le filtre de genre
          </button>
        )}
      </div>

      {/* Songs Grid / Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSongs.map((song) => {
          const isCurrent = currentSong?.id === song.id;
          return (
            <div
              key={song.id}
              className={`p-4 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 border transition-all flex flex-col justify-between group ${
                isCurrent ? 'border-[var(--primary-border)] bg-zinc-800/80 ring-1 ring-[var(--primary)]' : 'border-zinc-800/70'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shadow-md shrink-0 border border-zinc-800">
                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <button
                    onClick={() => onPlaySong(song)}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Play className="w-6 h-6 text-white fill-current" />
                  </button>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-white truncate group-hover:text-[var(--primary)]">
                    {song.title}
                  </h3>
                  <p className="text-xs text-zinc-400 truncate mt-0.5">{song.artist}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 font-medium">
                      {song.genre}
                    </span>
                    {song.bpm && (
                      <span className="text-[10px] text-zinc-500 font-mono">
                        {song.bpm} BPM
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-400">
                <span className="font-mono">{formatTime(song.duration)}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onAddToQueue(song)}
                    className="p-1.5 rounded-lg hover:bg-zinc-800 hover:text-white transition-colors"
                    title="Ajouter à la file d'attente"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onToggleLike(song.id)}
                    className={`p-1.5 rounded-lg hover:bg-zinc-800 transition-colors ${
                      song.liked ? 'text-[var(--primary)]' : 'hover:text-white'
                    }`}
                    title={song.liked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                  >
                    <Heart className={`w-4 h-4 ${song.liked ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => onPlaySong(song)}
                    className="px-3 py-1 bg-[var(--primary)] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Lire</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
