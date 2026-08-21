import React from 'react';
import { Artist, Song } from '../../types';
import { Play, Heart, Disc, Sparkles, Radio, ExternalLink, Users, Trophy } from 'lucide-react';

interface ArtistDetailPageProps {
  artist: Artist;
  allSongs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onToggleLike: (songId: string) => void;
}

export const ArtistDetailPage: React.FC<ArtistDetailPageProps> = ({
  artist,
  allSongs,
  currentSong,
  isPlaying,
  onPlaySong,
  onToggleLike
}) => {
  const artistSongs = allSongs.filter(
    (s) => s.artistId === artist.id || s.artist.toLowerCase().includes(artist.name.toLowerCase()) || artist.name.toLowerCase().includes(s.artist.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-32 animate-fade-in p-4 sm:p-8">
      {/* Artist Banner */}
      <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 flex items-end p-6 sm:p-10">
        <img
          src={artist.banner || artist.image}
          alt={artist.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--primary)] bg-zinc-900/90 border border-zinc-700 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profil Artiste Vérifié</span>
          </div>
          
          <h1 className="text-3xl sm:text-6xl font-black text-white tracking-tight flex items-center gap-3">
            <span>{artist.name}</span>
            {artist.emoji && <span className="text-3xl sm:text-5xl">{artist.emoji}</span>}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-zinc-300 font-mono">
            <span className="flex items-center gap-1.5 text-white font-bold">
              <Users className="w-4 h-4 text-[var(--primary)]" />
              {(artist.monthlyListeners / 1000000).toFixed(2)}M auditeurs mensuels
            </span>
            <span>•</span>
            <span className="text-zinc-300 font-medium">Audio Hi-Fi Master FLAC</span>
          </div>
        </div>
      </div>

      {/* Bio & Play Row */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-6">
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-4 flex-wrap">
            {artistSongs.length > 0 && (
              <button
                onClick={() => onPlaySong(artistSongs[0])}
                className="btn-primary-solid"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Écouter {artist.name}</span>
              </button>
            )}
            
            {artist.hits && artist.hits.length > 0 && (
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[var(--primary)]" />
                <span className="text-xs font-semibold text-zinc-400">Hits phares:</span>
                <span className="text-xs text-white font-medium">{artist.hits.join(', ')}</span>
              </div>
            )}
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">{artist.bio}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {artist.genres.map((g) => (
              <span key={g} className="px-3.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-medium text-zinc-300">
                {g}
              </span>
            ))}
          </div>

          {/* Socials */}
          {artist.socials && (
            <div className="flex gap-2 pt-2">
              {artist.socials.instagram && (
                <a href={artist.socials.instagram} target="_blank" rel="noreferrer" className="social-link-solid">
                  Instagram <ExternalLink className="w-3 h-3 inline ml-1" />
                </a>
              )}
              {artist.socials.spotify && (
                <a href={artist.socials.spotify} target="_blank" rel="noreferrer" className="social-link-solid">
                  Spotify <ExternalLink className="w-3 h-3 inline ml-1" />
                </a>
              )}
              {artist.socials.youtube && (
                <a href={artist.socials.youtube} target="_blank" rel="noreferrer" className="social-link-solid">
                  YouTube <ExternalLink className="w-3 h-3 inline ml-1" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl w-full md:w-72 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">Statistiques & Répertoire</span>
          <div className="flex items-center gap-2.5 text-xs text-zinc-200">
            <Disc className="w-4 h-4 text-[var(--primary)]" /> {artistSongs.length} titre(s) en catalogue
          </div>
          <div className="flex items-center gap-2.5 text-xs text-zinc-200">
            <Radio className="w-4 h-4 text-[var(--primary)]" /> Radio Artiste disponible
          </div>
        </div>
      </div>

      {/* Discography Tracks List */}
      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Disc className="w-5 h-5 text-[var(--primary)]" />
          Discographie & Titres ({artistSongs.length})
        </h2>

        {artistSongs.length === 0 ? (
          <div className="p-8 text-center bg-zinc-900/40 rounded-2xl border border-zinc-800 text-zinc-400 text-xs">
            Aucun titre individuel chargé pour cet artiste.
          </div>
        ) : (
          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-3 divide-y divide-zinc-800/50">
            {artistSongs.map((song, idx) => {
              const isCurrent = currentSong?.id === song.id;
              return (
                <div
                  key={song.id}
                  onClick={() => onPlaySong(song)}
                  className={`flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800/50 transition-colors group cursor-pointer ${
                    isCurrent ? 'bg-zinc-800/80 ring-1 ring-[var(--primary)]' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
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
                      <p className="text-xs text-zinc-400 truncate">{song.album} • {song.genre}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                    <span className="hidden sm:inline">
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
        )}
      </div>
    </div>
  );
};
