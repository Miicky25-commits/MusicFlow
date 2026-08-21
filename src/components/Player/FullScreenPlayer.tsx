import React, { useEffect, useRef } from 'react';
import { Song, RepeatMode, VisualizerMode } from '../../types';
import { AudioVisualizer } from './AudioVisualizer';
import {
  ChevronDown,
  Heart,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
  Shuffle,
  Volume2,
  VolumeX,
  Sliders,
  Sparkles,
  Disc3,
  Mic2
} from 'lucide-react';

interface FullScreenPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  repeatMode: RepeatMode;
  isShuffled: boolean;
  visualizerMode: VisualizerMode;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleRepeat: () => void;
  onToggleShuffle: () => void;
  onToggleLike: (songId: string) => void;
  onOpenEqualizer: () => void;
  onToggleVisualizerMode: () => void;
}

export const FullScreenPlayer: React.FC<FullScreenPlayerProps> = ({
  isOpen,
  onClose,
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  repeatMode,
  isShuffled,
  visualizerMode,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleRepeat,
  onToggleShuffle,
  onToggleLike,
  onOpenEqualizer,
  onToggleVisualizerMode
}) => {
  const [activeTab, setActiveTab] = React.useState<'cover' | 'lyrics'>('cover');
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const activeLyricIndex = currentSong?.lyrics
    ? currentSong.lyrics.reduce((acc, line, idx) => (currentTime >= line.time ? idx : acc), -1)
    : -1;

  useEffect(() => {
    if (activeTab === 'lyrics' && activeLyricIndex >= 0 && lyricsContainerRef.current) {
      const lineElem = document.getElementById(`lyric-line-${activeLyricIndex}`);
      if (lineElem) {
        lineElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeLyricIndex, activeTab]);

  if (!isOpen || !currentSong) return null;

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950 flex flex-col justify-between overflow-hidden select-none animate-fade-in">
      {/* Background Ambient Glow */}
      <div
        className="absolute inset-0 opacity-20 filter blur-3xl scale-125 pointer-events-none transition-all duration-1000"
        style={{
          backgroundImage: `url(${currentSong.coverUrl})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Top Bar */}
      <div className="relative z-10 p-6 flex items-center justify-between">
        <button
          id="close-fullscreen-player-btn"
          onClick={onClose}
          className="p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900/80 border border-zinc-800 transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </button>

        {/* View Switcher: Cover vs Lyrics */}
        <div className="flex items-center bg-zinc-900/90 p-1 rounded-full border border-zinc-800">
          <button
            onClick={() => setActiveTab('cover')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'cover'
                ? 'bg-[var(--primary)] text-white shadow'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Disc3 className="w-3.5 h-3.5" /> Vinyle & Disque
          </button>
          <button
            onClick={() => setActiveTab('lyrics')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'lyrics'
                ? 'bg-[var(--primary)] text-white shadow'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Mic2 className="w-3.5 h-3.5" /> Paroles Synchro
          </button>
        </div>

        <button
          onClick={onOpenEqualizer}
          className="p-2 text-zinc-400 hover:text-[var(--primary)] rounded-full bg-zinc-900/80 border border-zinc-800 transition-colors"
          title="Égaliseur Audio"
        >
          <Sliders className="w-5 h-5" />
        </button>
      </div>

      {/* Center Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 max-w-4xl mx-auto w-full min-h-0">
        {activeTab === 'cover' ? (
          <div className="flex flex-col items-center justify-center gap-6 w-full animate-fade-in">
            {/* Spinning Vinyl Cover Art */}
            <div className="relative group cursor-pointer" onClick={onTogglePlay}>
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
                <img
                  src={currentSong.coverUrl}
                  alt={currentSong.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>

              {/* Animated Floating Vinyl Ring behind */}
              <div
                className={`absolute -right-8 top-1/2 -translate-y-1/2 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-zinc-900 border-4 border-zinc-800 shadow-2xl flex items-center justify-center -z-10 transition-all duration-700 ${
                  isPlaying ? 'translate-x-6 animate-spin [animation-duration:12s]' : 'translate-x-0 opacity-40'
                }`}
              >
                <div className="w-20 h-20 rounded-full border-2 border-zinc-700 bg-zinc-950 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-[var(--primary)]" />
                </div>
              </div>
            </div>

            {/* Audio Visualizer Strip */}
            <div className="w-full max-w-md h-16 bg-zinc-900/60 rounded-xl p-2 border border-zinc-800 relative group">
              <AudioVisualizer mode={visualizerMode} isPlaying={isPlaying} />
              <button
                onClick={onToggleVisualizerMode}
                className="absolute top-2 right-2 p-1 text-xs bg-zinc-800 text-zinc-300 rounded px-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-[var(--primary)]" /> Mode: {visualizerMode}
              </button>
            </div>
          </div>
        ) : (
          /* Lyrics View */
          <div
            ref={lyricsContainerRef}
            className="w-full max-h-[380px] overflow-y-auto px-4 py-8 space-y-6 text-center scroll-smooth no-scrollbar"
          >
            {currentSong.lyrics && currentSong.lyrics.length > 0 ? (
              currentSong.lyrics.map((line, idx) => {
                const isActive = idx === activeLyricIndex;
                const isPast = idx < activeLyricIndex;
                return (
                  <p
                    key={idx}
                    id={`lyric-line-${idx}`}
                    onClick={() => onSeek(line.time)}
                    className={`cursor-pointer transition-all duration-300 font-bold ${
                      isActive
                        ? 'text-2xl sm:text-3xl text-white scale-105 drop-shadow-md text-[var(--primary)]'
                        : isPast
                        ? 'text-lg sm:text-xl text-zinc-500 opacity-70 hover:text-zinc-300'
                        : 'text-lg sm:text-xl text-zinc-600 hover:text-zinc-400'
                    }`}
                  >
                    {line.text}
                  </p>
                );
              })
            ) : (
              <div className="py-20 text-zinc-500 text-sm">
                Paroles instrumentales ou non disponibles pour ce titre.
              </div>
            )}
          </div>
        )}

        {/* Song Info & Liked Button */}
        <div className="w-full max-w-md mt-4 flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-white truncate">{currentSong.title}</h1>
            <p className="text-sm text-zinc-400 truncate">{currentSong.artist} • {currentSong.album}</p>
          </div>
          <button
            onClick={() => onToggleLike(currentSong.id)}
            className={`p-2.5 rounded-full transition-transform active:scale-90 ${
              currentSong.liked ? 'text-[var(--primary)]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Heart className={`w-6 h-6 ${currentSong.liked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Audio Quality Specs Badge */}
        <div className="mt-2 flex items-center gap-2 text-[11px] font-mono text-zinc-400">
          <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
            {currentSong.audioSpecs?.format || 'FLAC'}
          </span>
          <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
            {currentSong.audioSpecs?.sampleRate || '48 kHz'}
          </span>
          <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
            {currentSong.audioSpecs?.bitrate || '320 kbps'}
          </span>
        </div>
      </div>

      {/* Bottom Controls Area */}
      <div className="relative z-10 p-6 max-w-2xl mx-auto w-full space-y-4">
        {/* Scrubber Slider */}
        <div className="space-y-1">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
          />
          <div className="flex justify-between text-xs font-mono text-zinc-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between">
          <button
            onClick={onToggleShuffle}
            className={`p-3 rounded-full transition-colors ${
              isShuffled ? 'text-[var(--primary)] bg-zinc-900' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Shuffle className="w-5 h-5" />
          </button>

          <button
            onClick={onPrev}
            className="p-3 text-zinc-200 hover:text-white transition-colors"
          >
            <SkipBack className="w-7 h-7 fill-current" />
          </button>

          <button
            onClick={onTogglePlay}
            className="w-16 h-16 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-2xl hover:opacity-90 active:scale-95 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-current" />
            ) : (
              <Play className="w-8 h-8 fill-current translate-x-0.5" />
            )}
          </button>

          <button
            onClick={onNext}
            className="p-3 text-zinc-200 hover:text-white transition-colors"
          >
            <SkipForward className="w-7 h-7 fill-current" />
          </button>

          <button
            onClick={onToggleRepeat}
            className={`p-3 rounded-full transition-colors ${
              repeatMode !== 'off' ? 'text-[var(--primary)] bg-zinc-900' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {repeatMode === 'one' ? <Repeat1 className="w-5 h-5" /> : <Repeat className="w-5 h-5" />}
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3 px-4 text-zinc-400 max-w-xs mx-auto">
          {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
          />
        </div>
      </div>
    </div>
  );
};
