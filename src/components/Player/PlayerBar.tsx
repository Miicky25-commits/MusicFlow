import React from 'react';
import { Song, RepeatMode, VisualizerMode } from '../../types';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Heart,
  Maximize2,
  Sliders,
  ListMusic,
  Moon,
  Activity,
  Gauge
} from 'lucide-react';

interface PlayerBarProps {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  repeatMode: RepeatMode;
  isShuffled: boolean;
  visualizerMode: VisualizerMode;
  isQueueOpen: boolean;
  sleepTimerActive: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onRateChange: (rate: number) => void;
  onToggleRepeat: () => void;
  onToggleShuffle: () => void;
  onToggleVisualizer: () => void;
  onOpenFullScreen: () => void;
  onOpenEqualizer: () => void;
  onOpenSleepTimer: () => void;
  onToggleQueue: () => void;
  onToggleLike: (id: string) => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  playbackRate,
  repeatMode,
  isShuffled,
  isQueueOpen,
  sleepTimerActive,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onRateChange,
  onToggleRepeat,
  onToggleShuffle,
  onOpenFullScreen,
  onOpenEqualizer,
  onOpenSleepTimer,
  onToggleQueue,
  onToggleLike
}) => {
  const [previousVolume, setPreviousVolume] = React.useState(0.8);
  const [showSpeedMenu, setShowSpeedMenu] = React.useState(false);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleMuteToggle = () => {
    if (volume > 0) {
      setPreviousVolume(volume);
      onVolumeChange(0);
    } else {
      onVolumeChange(previousVolume || 0.8);
    }
  };

  const speedOptions = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

  if (!currentSong) {
    return (
      <div className="h-20 bg-zinc-950/90 border-t border-zinc-800/80 backdrop-blur-xl px-4 flex items-center justify-between text-zinc-500 text-xs select-none">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--primary)]"></span>
          Sélectionnez un titre pour démarrer la lecture sur MusicFlow
        </span>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[var(--primary)]" />
          <span className="text-zinc-400">Moteur audio DSP prêt</span>
        </div>
      </div>
    );
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      id="persistent-player-bar"
      className="h-20 sm:h-24 bg-zinc-950/95 border-t border-zinc-800/80 backdrop-blur-2xl px-3 sm:px-6 flex items-center justify-between relative z-40 select-none shadow-[0_-10px_30px_rgba(0,0,0,0.6)]"
    >
      {/* Top progress indicator line - Solid single color */}
      <div
        className="absolute top-0 left-0 h-[2.5px] bg-[var(--primary)] transition-all duration-150"
        style={{ width: `${progressPercent}%` }}
      />

      {/* LEFT: Current Track Info */}
      <div className="flex items-center gap-3 w-1/4 min-w-[140px] max-w-[280px]">
        <div
          onClick={onOpenFullScreen}
          className="relative group cursor-pointer w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shadow-lg shrink-0 border border-zinc-800"
        >
          <img
            src={currentSong.coverUrl}
            alt={currentSong.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <Maximize2 className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p
            onClick={onOpenFullScreen}
            className="text-xs sm:text-sm font-semibold text-white truncate cursor-pointer hover:text-[var(--primary)] transition-colors"
          >
            {currentSong.title}
          </p>
          <p className="text-[11px] sm:text-xs text-zinc-400 truncate hover:text-zinc-200 cursor-pointer">
            {currentSong.artist}
          </p>
        </div>

        <button
          id="player-bar-like-btn"
          onClick={() => onToggleLike(currentSong.id)}
          className={`p-1.5 rounded-full hover:bg-zinc-900 transition-colors shrink-0 ${
            currentSong.liked ? 'text-[var(--primary)]' : 'text-zinc-400 hover:text-white'
          }`}
          title={currentSong.liked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${currentSong.liked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* CENTER: Main Controls & Scrubber */}
      <div className="flex flex-col items-center justify-center flex-1 max-w-xl px-2 sm:px-6">
        {/* Buttons Row */}
        <div className="flex items-center gap-2 sm:gap-4 mb-1">
          <button
            id="player-shuffle-btn"
            onClick={onToggleShuffle}
            className={`p-1.5 rounded-lg transition-colors hidden sm:block ${
              isShuffled ? 'text-[var(--primary)] bg-[var(--primary-subtle)] border border-[var(--primary-border)]' : 'text-zinc-400 hover:text-white'
            }`}
            title="Lecture aléatoire"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <button
            id="player-prev-btn"
            onClick={onPrev}
            className="p-1.5 text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
            title="Titre précédent"
          >
            <SkipBack className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
          </button>

          <button
            id="player-play-pause-btn"
            onClick={onTogglePlay}
            className="p-2.5 sm:p-3 bg-[var(--primary)] text-white hover:opacity-90 active:scale-95 rounded-full shadow-lg transition-all cursor-pointer"
            title={isPlaying ? 'Pause' : 'Lecture'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current translate-x-0.5" />
            )}
          </button>

          <button
            id="player-next-btn"
            onClick={onNext}
            className="p-1.5 text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
            title="Titre suivant"
          >
            <SkipForward className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
          </button>

          <button
            id="player-repeat-btn"
            onClick={onToggleRepeat}
            className={`p-1.5 rounded-lg transition-colors hidden sm:block ${
              repeatMode !== 'off' ? 'text-[var(--primary)] bg-[var(--primary-subtle)] border border-[var(--primary-border)]' : 'text-zinc-400 hover:text-white'
            }`}
            title={`Répétition: ${repeatMode === 'one' ? 'Un seul titre' : repeatMode === 'all' ? 'Toute la liste' : 'Désactivé'}`}
          >
            {repeatMode === 'one' ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
          </button>
        </div>

        {/* Progress Bar & Timestamps */}
        <div className="w-full flex items-center gap-2 sm:gap-3">
          <span className="text-[11px] font-mono text-[var(--primary)] w-8 text-right shrink-0">
            {formatTime(currentTime)}
          </span>
          <div className="relative flex-1 group flex items-center">
            <input
              id="player-scrubber-slider"
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={(e) => onSeek(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 group-hover:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-[var(--primary)] transition-all"
            />
          </div>
          <span className="text-[11px] font-mono text-zinc-500 w-8 shrink-0">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* RIGHT: Auxiliary Controls (Speed, EQ, Sleep, Queue, Volume) */}
      <div className="flex items-center justify-end gap-1.5 sm:gap-3 w-1/4 min-w-[120px] max-w-[280px]">
        {/* Speed menu */}
        <div className="relative hidden md:block">
          <button
            id="speed-toggle-btn"
            onClick={() => setShowSpeedMenu(!showSpeedMenu)}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors flex items-center gap-1 text-[11px] font-mono"
            title="Vitesse de lecture"
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{playbackRate}x</span>
          </button>

          {showSpeedMenu && (
            <div className="absolute bottom-full right-0 mb-2 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl p-1.5 space-y-0.5 z-50">
              {speedOptions.map((rate) => (
                <button
                  key={rate}
                  onClick={() => {
                    onRateChange(rate);
                    setShowSpeedMenu(false);
                  }}
                  className={`w-full text-left px-3 py-1 text-xs rounded-lg ${
                    playbackRate === rate ? 'bg-[var(--primary)] text-white font-bold' : 'text-zinc-300 hover:bg-zinc-800'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Equalizer button */}
        <button
          id="player-bar-eq-btn"
          onClick={onOpenEqualizer}
          className="p-1.5 text-zinc-400 hover:text-[var(--primary)] rounded-lg hover:bg-zinc-900 transition-colors hidden sm:block"
          title="Égaliseur Audio DSP"
        >
          <Sliders className="w-4 h-4" />
        </button>

        {/* Sleep Timer */}
        <button
          id="player-bar-sleep-btn"
          onClick={onOpenSleepTimer}
          className={`p-1.5 rounded-lg transition-colors hidden sm:block ${
            sleepTimerActive ? 'text-[var(--primary)] bg-[var(--primary-subtle)]' : 'text-zinc-400 hover:text-white'
          }`}
          title="Minuteur de veille"
        >
          <Moon className="w-4 h-4" />
        </button>

        {/* Queue Drawer Button */}
        <button
          id="player-bar-queue-btn"
          onClick={onToggleQueue}
          className={`p-1.5 rounded-lg transition-colors ${
            isQueueOpen ? 'text-[var(--primary)] bg-[var(--primary-subtle)]' : 'text-zinc-400 hover:text-white'
          }`}
          title="File d'attente"
        >
          <ListMusic className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Volume Slider */}
        <div className="hidden lg:flex items-center gap-2 text-zinc-400 w-24 xl:w-28">
          <button onClick={handleMuteToggle} className="hover:text-white transition-colors">
            {volume === 0 ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            id="player-bar-volume-slider"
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
