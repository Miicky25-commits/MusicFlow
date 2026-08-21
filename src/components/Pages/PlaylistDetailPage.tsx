import React from 'react';
import { Playlist, Song } from '../../types';
import {
  Play,
  Shuffle,
  Heart,
  Clock,
  Trash2,
  Share2,
  Music,
  Plus
} from 'lucide-react';

interface PlaylistDetailPageProps {
  playlist: Playlist;
  allSongs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onPlayPlaylist: (playlist: Playlist, shuffle?: boolean) => void;
  onToggleLike: (songId: string) => void;
  onRemoveSongFromPlaylist: (playlistId: string, songId: string) => void;
  onDeletePlaylist?: (playlistId: string) => void;
  onOpenExplore: () => void;
}

export const PlaylistDetailPage: React.FC<PlaylistDetailPageProps> = ({
  playlist,
  allSongs,
  currentSong,
  isPlaying,
  onPlaySong,
  onPlayPlaylist,
  onToggleLike,
  onRemoveSongFromPlaylist,
  onDeletePlaylist,
  onOpenExplore
}) => {
  const songsInPlaylist = playlist.songIds
    .map((id) => allSongs.find((s) => s.id === id))
    .filter((s): s is Song => Boolean(s));

  const totalDuration = songsInPlaylist.reduce((acc, s) => acc + s.duration, 0);
  const totalMinutes = Math.floor(totalDuration / 60);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-32 animate-fade-in">
      {/* Playlist Hero Header - Solid background */}
      <div className="relative p-6 sm:p-10 bg-zinc-900 border-b border-zinc-800 flex flex-col md:flex-row items-center md:items-end gap-6 sm:gap-8">
        <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden shadow-2xl shrink-0 border border-zinc-800">
          <img src={playlist.coverUrl} alt={playlist.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex-1 text-center md:text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">Playlist Publique</span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">{playlist.title}</h1>
          <p className="text-sm text-zinc-300 max-w-xl">{playlist.description}</p>
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-medium text-zinc-400">
            <span className="text-white font-semibold">{playlist.author}</span>
            <span>•</span>
            <span>{songsInPlaylist.length} titre(s)</span>
            <span>•</span>
            <span>Environ {totalMinutes} min</span>
          </div>
        </div>
      </div>

      {/* Action Controls Bar */}
      <div className="px-6 sm:px-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            id="play-all-playlist-btn"
            onClick={() => onPlayPlaylist(playlist, false)}
            className="w-14 h-14 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-xl hover:opacity-90 active:scale-95 transition-all"
            title="Tout lire"
          >
            <Play className="w-6 h-6 fill-current translate-x-0.5" />
          </button>

          <button
            id="shuffle-playlist-btn"
            onClick={() => onPlayPlaylist(playlist, true)}
            className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Lecture aléatoire"
          >
            <Shuffle className="w-5 h-5" />
          </button>

          <button
            onClick={copyShareLink}
            className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Partager la playlist"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {onDeletePlaylist && playlist.id.startsWith('custom-') && (
          <button
            onClick={() => onDeletePlaylist(playlist.id)}
            className="flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/40 border border-rose-900/40 rounded-xl transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Supprimer la playlist
          </button>
        )}
      </div>

      {/* Track List Table */}
      <div className="px-6 sm:px-10">
        {songsInPlaylist.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900/40 rounded-2xl border border-zinc-800/80 space-y-3">
            <Music className="w-10 h-10 text-zinc-600 mx-auto" />
            <h3 className="text-base font-bold text-white">Cette playlist est vide</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Ajoutez des morceaux depuis la page Explorer pour composer votre mix parfait.
            </p>
            <button
              onClick={onOpenExplore}
              className="btn-primary-solid text-xs inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Découvrir des titres
            </button>
          </div>
        ) : (
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-800/60">
            <div className="grid grid-cols-12 px-4 py-3 text-xs font-bold text-zinc-400 uppercase tracking-wider">
              <div className="col-span-1 text-center">#</div>
              <div className="col-span-6 sm:col-span-5">Titre</div>
              <div className="col-span-3 hidden sm:block">Album</div>
              <div className="col-span-5 sm:col-span-3 text-right flex items-center justify-end gap-1">
                <Clock className="w-3.5 h-3.5" /> Durée
              </div>
            </div>

            {songsInPlaylist.map((song, idx) => {
              const isCurrent = currentSong?.id === song.id;
              return (
                <div
                  key={song.id}
                  onClick={() => onPlaySong(song)}
                  className={`grid grid-cols-12 items-center px-4 py-3 text-xs text-zinc-300 hover:bg-zinc-800/60 cursor-pointer group transition-colors ${
                    isCurrent ? 'bg-zinc-800/90 text-white font-semibold' : ''
                  }`}
                >
                  {/* # or Play */}
                  <div className="col-span-1 text-center flex items-center justify-center">
                    <span className="group-hover:hidden font-mono text-zinc-500">
                      {idx + 1}
                    </span>
                    <Play className="w-4 h-4 hidden group-hover:block text-[var(--primary)] fill-current" />
                  </div>

                  {/* Title & Artist */}
                  <div className="col-span-6 sm:col-span-5 flex items-center gap-3 min-w-0 pr-2">
                    <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover shadow shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-white truncate group-hover:text-[var(--primary)]">{song.title}</p>
                      <p className="text-[11px] text-zinc-400 truncate">{song.artist}</p>
                    </div>
                  </div>

                  {/* Album */}
                  <div className="col-span-3 hidden sm:block truncate text-zinc-400">
                    {song.album}
                  </div>

                  {/* Duration & Actions */}
                  <div className="col-span-5 sm:col-span-3 flex items-center justify-end gap-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(song.id);
                      }}
                      className={`p-1 hover:scale-110 transition-transform ${
                        song.liked ? 'text-[var(--primary)]' : 'text-zinc-500 hover:text-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${song.liked ? 'fill-current' : ''}`} />
                    </button>

                    <span className="font-mono text-zinc-400 w-10">
                      {formatTime(song.duration)}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveSongFromPlaylist(playlist.id, song.id);
                      }}
                      className="p-1 text-zinc-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Retirer de la playlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
