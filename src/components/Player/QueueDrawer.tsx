import React from 'react';
import { Song } from '../../types';
import { ListMusic, Trash2, X, Play, Music, Sparkles } from 'lucide-react';

interface QueueDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  queue: Song[];
  currentIndex: number;
  onPlaySongAtIndex: (index: number) => void;
  onRemoveFromQueue: (index: number) => void;
  onClearQueue: () => void;
  onSaveAsPlaylist: () => void;
}

export const QueueDrawer: React.FC<QueueDrawerProps> = ({
  isOpen,
  onClose,
  queue,
  currentIndex,
  onPlaySongAtIndex,
  onRemoveFromQueue,
  onClearQueue,
  onSaveAsPlaylist
}) => {
  if (!isOpen) return null;

  const currentSong = queue[currentIndex];
  const upcomingSongs = queue.slice(currentIndex + 1);

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-zinc-950/95 border-l border-zinc-800 backdrop-blur-xl shadow-2xl flex flex-col animate-slide-in">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ListMusic className="w-5 h-5 text-purple-400" />
          <h3 className="font-bold text-white text-base">File d'attente ({queue.length})</h3>
        </div>
        <div className="flex items-center gap-2">
          {queue.length > 0 && (
            <button
              id="clear-queue-btn"
              onClick={onClearQueue}
              className="text-xs text-zinc-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
              title="Vider la file"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button
            id="close-queue-btn"
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Currently Playing */}
        {currentSong && (
          <div>
            <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider block mb-2">
              En cours de lecture
            </span>
            <div className="flex items-center gap-3 p-2.5 bg-purple-950/40 border border-purple-500/30 rounded-xl">
              <img
                src={currentSong.coverUrl}
                alt={currentSong.title}
                className="w-12 h-12 rounded-lg object-cover shadow"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{currentSong.title}</p>
                <p className="text-xs text-zinc-400 truncate">{currentSong.artist}</p>
              </div>
              <div className="flex items-center gap-1 text-purple-400">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping"></span>
              </div>
            </div>
          </div>
        )}

        {/* Up Next */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              À suivre ({upcomingSongs.length})
            </span>
            {upcomingSongs.length > 0 && (
              <button
                id="save-queue-playlist-btn"
                onClick={onSaveAsPlaylist}
                className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> Créer une playlist
              </button>
            )}
          </div>

          {upcomingSongs.length === 0 ? (
            <div className="text-center py-10 text-zinc-500 text-xs">
              <Music className="w-8 h-8 mx-auto mb-2 opacity-40" />
              Aucun titre suivant dans la file.
              <p className="text-zinc-600 mt-1">Ajoutez des chansons depuis l'accueil ou l'explorateur.</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {upcomingSongs.map((song, idx) => {
                const actualIndex = currentIndex + 1 + idx;
                return (
                  <div
                    key={`${song.id}-${actualIndex}`}
                    className="group flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-900/80 transition-colors"
                  >
                    <span className="w-5 text-xs text-zinc-500 text-center font-mono">
                      {idx + 1}
                    </span>
                    <img
                      src={song.coverUrl}
                      alt={song.title}
                      className="w-10 h-10 rounded-md object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate group-hover:text-purple-300">
                        {song.title}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate">{song.artist}</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onPlaySongAtIndex(actualIndex)}
                        className="p-1 text-zinc-400 hover:text-white rounded hover:bg-zinc-800"
                        title="Lire maintenant"
                      >
                        <Play className="w-4 h-4 fill-current" />
                      </button>
                      <button
                        onClick={() => onRemoveFromQueue(actualIndex)}
                        className="p-1 text-zinc-400 hover:text-rose-400 rounded hover:bg-zinc-800"
                        title="Retirer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
