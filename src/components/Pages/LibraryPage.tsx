import React, { useState } from 'react';
import { Song, Playlist, Album, Artist } from '../../types';
import {
  Heart,
  ListMusic,
  Disc,
  User,
  Plus,
  Upload,
  Play,
  Download,
  FolderHeart,
  Trash2
} from 'lucide-react';

interface LibraryPageProps {
  songs: Song[];
  playlists: Playlist[];
  albums: Album[];
  artists: Artist[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onSelectPlaylist: (id: string) => void;
  onSelectArtist: (id: string) => void;
  onCreatePlaylist: () => void;
  onOpenUpload: () => void;
  onToggleLike: (songId: string) => void;
  onDeleteCustomSong?: (songId: string) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({
  songs,
  playlists,
  albums,
  artists,
  currentSong,
  isPlaying,
  onPlaySong,
  onSelectPlaylist,
  onSelectArtist,
  onCreatePlaylist,
  onOpenUpload,
  onToggleLike,
  onDeleteCustomSong
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'playlists' | 'liked' | 'albums' | 'artists' | 'uploads'>('playlists');

  const likedSongs = songs.filter((s) => s.liked);
  const uploadedSongs = songs.filter((s) => s.isCustomUpload);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const exportLibraryJSON = () => {
    const data = {
      playlists,
      likedSongIds: likedSongs.map(s => s.id),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `musicflow-library-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-8 space-y-8 max-w-7xl mx-auto pb-32 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
            <FolderHeart className="w-8 h-8 text-[var(--primary)]" />
            Ma Bibliothèque
          </h1>
          <p className="text-sm text-zinc-400">
            Retrouvez l’ensemble de vos créations, titres favoris et imports personnalisés.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportLibraryJSON}
            className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-semibold rounded-xl transition-colors"
            title="Exporter la bibliothèque en JSON"
          >
            <Download className="w-4 h-4" /> Exporter
          </button>
          <button
            id="lib-create-playlist-btn"
            onClick={onCreatePlaylist}
            className="btn-primary-solid text-xs font-bold"
          >
            <Plus className="w-4 h-4" /> Créer une playlist
          </button>
        </div>
      </div>

      {/* Sub tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('playlists')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeSubTab === 'playlists'
              ? 'bg-[var(--primary)] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <ListMusic className="w-4 h-4" /> Playlists ({playlists.length})
        </button>

        <button
          onClick={() => setActiveSubTab('liked')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeSubTab === 'liked'
              ? 'bg-[var(--primary)] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Heart className="w-4 h-4" /> Titres aimés ({likedSongs.length})
        </button>

        <button
          onClick={() => setActiveSubTab('uploads')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeSubTab === 'uploads'
              ? 'bg-[var(--primary)] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Upload className="w-4 h-4" /> Mes Imports ({uploadedSongs.length})
        </button>

        <button
          onClick={() => setActiveSubTab('albums')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeSubTab === 'albums'
              ? 'bg-[var(--primary)] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Disc className="w-4 h-4" /> Albums ({albums.length})
        </button>

        <button
          onClick={() => setActiveSubTab('artists')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeSubTab === 'artists'
              ? 'bg-[var(--primary)] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <User className="w-4 h-4" /> Artistes ({artists.length})
        </button>
      </div>

      {/* Content views */}
      {activeSubTab === 'playlists' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              onClick={() => onSelectPlaylist(playlist.id)}
              className="card-solid group cursor-pointer"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3 shadow border border-zinc-800">
                <img src={playlist.coverUrl} alt={playlist.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-8 h-8 text-white fill-current" />
                </div>
              </div>
              <h3 className="font-bold text-white text-sm truncate group-hover:text-[var(--primary)]">{playlist.title}</h3>
              <p className="text-xs text-zinc-400 line-clamp-2 mt-1">{playlist.description}</p>
              <span className="text-[10px] text-zinc-500 font-mono mt-2 block">{playlist.songIds.length} titre(s)</span>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === 'liked' && (
        <div>
          {likedSongs.length === 0 ? (
            <div className="text-center py-16 bg-zinc-900/30 rounded-3xl border border-zinc-800/80">
              <Heart className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">Aucun titre aimé</h3>
              <p className="text-xs text-zinc-500 mt-1">Cliquez sur le cœur d'un titre pour l'ajouter à vos favoris.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {likedSongs.map((song, idx) => (
                <div
                  key={song.id}
                  onClick={() => onPlaySong(song)}
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/40 hover:bg-zinc-800/70 border border-zinc-800/60 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 text-xs text-zinc-500 font-mono text-center">{idx + 1}</span>
                    <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate group-hover:text-[var(--primary)]">{song.title}</p>
                      <p className="text-[11px] text-zinc-400 truncate">{song.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                    <span>{formatTime(song.duration)}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(song.id);
                      }}
                      className="text-[var(--primary)] p-1 hover:scale-110 transition-transform"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'uploads' && (
        <div>
          {uploadedSongs.length === 0 ? (
            <div className="text-center py-16 bg-zinc-900/30 rounded-3xl border border-zinc-800/80">
              <Upload className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">Aucun fichier importé</h3>
              <p className="text-xs text-zinc-500 mt-1 mb-4">Importez vos propres fichiers MP3/WAV avec tags et analyseur audio DSP.</p>
              <button onClick={onOpenUpload} className="btn-primary-solid text-xs">
                <Upload className="w-4 h-4" /> Importer un fichier audio
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {uploadedSongs.map((song) => (
                <div
                  key={song.id}
                  onClick={() => onPlaySong(song)}
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/40 hover:bg-zinc-800/70 border border-zinc-800/60 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate group-hover:text-[var(--primary)]">{song.title}</p>
                      <p className="text-[11px] text-zinc-400 truncate">{song.artist} • Import Local</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onDeleteCustomSong) onDeleteCustomSong(song.id);
                      }}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 rounded-lg"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-[var(--primary)] text-white rounded-full">
                      <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'albums' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {albums.map((album) => (
            <div
              key={album.id}
              className="card-solid group cursor-pointer"
            >
              <img src={album.coverUrl} alt={album.title} className="w-full aspect-square rounded-xl object-cover mb-3 shadow border border-zinc-800" />
              <h3 className="font-bold text-white text-sm truncate group-hover:text-[var(--primary)]">{album.title}</h3>
              <p className="text-xs text-zinc-400">{album.artist} • {album.year}</p>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === 'artists' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <div
              key={artist.id}
              onClick={() => onSelectArtist(artist.id)}
              className="artist-card-solid group"
            >
              <div>
                <div className="artist-header-solid">
                  <span className="text-2xl">{artist.emoji || '🎵'}</span>
                  <span className="badge-neutral text-[11px]">Artiste</span>
                </div>

                <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-zinc-800">
                  <img
                    src={artist.banner || artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                <h3 className="font-bold text-white text-base group-hover:text-[var(--primary)]">
                  {artist.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">{artist.genres.join(' • ')}</p>
                <p className="text-xs text-zinc-400 font-mono mt-1">
                  {(artist.monthlyListeners / 1000000).toFixed(1)}M auditeurs/mois
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <span>Profil & Discographie</span>
                <span className="text-[var(--primary)] font-bold">Explorer →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
