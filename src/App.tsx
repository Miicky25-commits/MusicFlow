import { useState, useEffect, useCallback } from 'react';
import {
  Song,
  Playlist,
  Artist,
  Album,
  ActiveTab,
  RepeatMode,
  VisualizerMode,
  EqualizerSettings,
  UserProfile,
  ColorStyle
} from './types';
import {
  INITIAL_SONGS,
  INITIAL_PLAYLISTS,
  INITIAL_ARTISTS,
  INITIAL_ALBUMS
} from './data/musicData';
import { AudioEngine } from './services/audioEngine';

// Components
import { Sidebar } from './components/Navigation/Sidebar';
import { Header } from './components/Navigation/Header';
import { PlayerBar } from './components/Player/PlayerBar';
import { FullScreenPlayer } from './components/Player/FullScreenPlayer';
import { EqualizerModal } from './components/Player/EqualizerModal';
import { QueueDrawer } from './components/Player/QueueDrawer';
import { SleepTimerModal } from './components/Player/SleepTimerModal';

// Pages
import { HomePage } from './components/Pages/HomePage';
import { ExplorePage } from './components/Pages/ExplorePage';
import { ArtistsPage } from './components/Pages/ArtistsPage';
import { LibraryPage } from './components/Pages/LibraryPage';
import { PlaylistDetailPage } from './components/Pages/PlaylistDetailPage';
import { ArtistDetailPage } from './components/Pages/ArtistDetailPage';
import { ArchitecturePage } from './components/Pages/ArchitecturePage';

// Shared Modals
import { AuthModal } from './components/Shared/AuthModal';
import { UploadModal } from './components/Shared/UploadModal';
import { CreatePlaylistModal } from './components/Shared/CreatePlaylistModal';

const DEFAULT_EQ_SETTINGS: EqualizerSettings = {
  enabled: true,
  preset: 'flat',
  bands: {
    '60Hz': 0,
    '250Hz': 0,
    '1kHz': 0,
    '4kHz': 0,
    '16kHz': 0
  },
  bassBoost: 0,
  spatial: 0
};

export default function App() {
  // --- Color Style (3 distinct solid proposals: amber, emerald, indigo) ---
  const [colorStyle, setColorStyle] = useState<ColorStyle>(() => {
    const saved = localStorage.getItem('musicflow_color_style') as ColorStyle;
    return saved === 'emerald' || saved === 'indigo' || saved === 'amber' ? saved : 'amber';
  });

  useEffect(() => {
    document.body.setAttribute('data-theme-style', colorStyle);
    localStorage.setItem('musicflow_color_style', colorStyle);
  }, [colorStyle]);

  // --- Data State ---
  const [songs, setSongs] = useState<Song[]>(() => {
    const saved = localStorage.getItem('musicflow_songs');
    return saved ? JSON.parse(saved) : INITIAL_SONGS;
  });

  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    const saved = localStorage.getItem('musicflow_playlists');
    return saved ? JSON.parse(saved) : INITIAL_PLAYLISTS;
  });

  const [artists] = useState<Artist[]>(INITIAL_ARTISTS);
  const [albums] = useState<Album[]>(INITIAL_ALBUMS);

  // User Profile
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('musicflow_user');
    return saved
      ? JSON.parse(saved)
      : {
          id: 'user-default-1',
          name: 'Alex Vance',
          email: 'alex@musicflow.io',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
          plan: 'Premium Hi-Fi',
          streamingQuality: 'Lossless FLAC',
          theme: 'dark'
        };
  });

  // Navigation State
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileView, setIsMobileView] = useState(false);

  // Audio Playback State
  const [currentSong, setCurrentSong] = useState<Song | null>(INITIAL_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(INITIAL_SONGS[0].duration);
  const [volume, setVolume] = useState(0.85);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off');
  const [isShuffled, setIsShuffled] = useState(false);

  // Queue
  const [queue, setQueue] = useState<Song[]>(INITIAL_SONGS);
  const [queueIndex, setQueueIndex] = useState(0);

  // Modals & Panels
  const [isFullScreenOpen, setIsFullScreenOpen] = useState(false);
  const [isEqualizerOpen, setIsEqualizerOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [isSleepTimerOpen, setIsSleepTimerOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isCreatePlaylistOpen, setIsCreatePlaylistOpen] = useState(false);

  // Equalizer & Visualizer
  const [eqSettings, setEqSettings] = useState<EqualizerSettings>(DEFAULT_EQ_SETTINGS);
  const [visualizerMode, setVisualizerMode] = useState<VisualizerMode>('bars');

  // Sleep Timer
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);
  const [remainingSleepSeconds, setRemainingSleepSeconds] = useState<number | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('musicflow_songs', JSON.stringify(songs));
  }, [songs]);

  useEffect(() => {
    localStorage.setItem('musicflow_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('musicflow_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('musicflow_user');
    }
  }, [user]);

  // Audio Engine Singleton instance
  const [engine] = useState(() => AudioEngine.getInstance());

  // Callbacks for Audio Engine events
  const handleTimeUpdate = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handleDurationChange = useCallback((dur: number) => {
    setDuration(dur);
  }, []);

  const handleTrackEnded = useCallback(() => {
    setRepeatMode((currentRepeat) => {
      if (currentRepeat === 'one') {
        engine.seek(0);
        engine.play();
        return currentRepeat;
      }
      
      setQueue((q) => {
        setQueueIndex((idx) => {
          const nextIdx = idx + 1;
          if (nextIdx < q.length) {
            const nextSong = q[nextIdx];
            setCurrentSong(nextSong);
            engine.loadAndPlay(nextSong);
            return nextIdx;
          } else if (currentRepeat === 'all') {
            const firstSong = q[0];
            setCurrentSong(firstSong);
            engine.loadAndPlay(firstSong);
            return 0;
          } else {
            setIsPlaying(false);
            return idx;
          }
        });
        return q;
      });
      return currentRepeat;
    });
  }, [engine]);

  // Initialize engine listeners
  useEffect(() => {
    const unsubTime = engine.onTimeUpdate((time, dur) => {
      handleTimeUpdate(time);
      if (dur && !isNaN(dur) && isFinite(dur)) {
        handleDurationChange(dur);
      }
    });

    const unsubState = engine.onStateChange((playing) => {
      setIsPlaying(playing);
    });

    const unsubEnded = engine.onTrackEnd(() => {
      handleTrackEnded();
    });

    return () => {
      unsubTime();
      unsubState();
      unsubEnded();
    };
  }, [engine, handleTimeUpdate, handleDurationChange, handleTrackEnded]);

  // Handle Play Song
  const handlePlaySong = (song: Song) => {
    // If already playing this song, toggle play/pause
    if (currentSong?.id === song.id) {
      if (isPlaying) {
        engine.pause();
      } else {
        engine.play();
      }
      return;
    }

    setCurrentSong(song);
    // Find index in queue or set queue to include this song
    const idx = queue.findIndex((s) => s.id === song.id);
    if (idx !== -1) {
      setQueueIndex(idx);
    } else {
      setQueue([song, ...queue]);
      setQueueIndex(0);
    }

    // Increment play count locally
    setSongs((prev) =>
      prev.map((s) => (s.id === song.id ? { ...s, plays: (s.plays || 0) + 1 } : s))
    );

    engine.loadAndPlay(song);
  };

  // Toggle Play / Pause
  const handleTogglePlay = () => {
    if (!currentSong && queue.length > 0) {
      handlePlaySong(queue[0]);
      return;
    }
    if (isPlaying) {
      engine.pause();
    } else {
      engine.play();
    }
  };

  // Next Track
  const handleNextTrack = () => {
    if (queue.length === 0) return;
    let nextIdx = queueIndex + 1;
    if (nextIdx >= queue.length) {
      nextIdx = 0; // loop
    }
    setQueueIndex(nextIdx);
    const nextSong = queue[nextIdx];
    setCurrentSong(nextSong);
    engine.loadAndPlay(nextSong);
  };

  // Prev Track
  const handlePrevTrack = () => {
    if (currentTime > 3) {
      engine.seek(0);
      return;
    }
    if (queue.length === 0) return;
    let prevIdx = queueIndex - 1;
    if (prevIdx < 0) {
      prevIdx = queue.length - 1;
    }
    setQueueIndex(prevIdx);
    const prevSong = queue[prevIdx];
    setCurrentSong(prevSong);
    engine.loadAndPlay(prevSong);
  };

  // Seek
  const handleSeek = (time: number) => {
    setCurrentTime(time);
    engine.seek(time);
  };

  // Volume
  const handleVolumeChange = (vol: number) => {
    setVolume(vol);
    engine.setVolume(vol);
  };

  // Playback Rate
  const handlePlaybackRateChange = (rate: number) => {
    setPlaybackRate(rate);
    engine.setPlaybackRate(rate);
  };

  // Toggle Repeat
  const handleToggleRepeat = () => {
    setRepeatMode((prev) => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  };

  // Toggle Shuffle
  const handleToggleShuffle = () => {
    setIsShuffled((prev) => {
      const nextVal = !prev;
      if (nextVal) {
        // Shuffle queue keeping current song first
        if (currentSong) {
          const rest = queue.filter((s) => s.id !== currentSong.id);
          const shuffled = [...rest].sort(() => Math.random() - 0.5);
          setQueue([currentSong, ...shuffled]);
          setQueueIndex(0);
        }
      } else {
        // Revert to default songs
        setQueue(songs);
        if (currentSong) {
          const idx = songs.findIndex((s) => s.id === currentSong.id);
          setQueueIndex(idx !== -1 ? idx : 0);
        }
      }
      return nextVal;
    });
  };

  // Like Song
  const handleToggleLike = (songId: string) => {
    setSongs((prev) =>
      prev.map((s) => {
        if (s.id === songId) {
          const updated = { ...s, liked: !s.liked };
          if (currentSong?.id === songId) {
            setCurrentSong(updated);
          }
          return updated;
        }
        return s;
      })
    );
  };

  // Equalizer Updates
  const handleUpdateEqSettings = (newSettings: EqualizerSettings) => {
    setEqSettings(newSettings);
    engine.setEqualizerSettings(newSettings);
  };

  // Visualizer Mode
  const handleToggleVisualizerMode = () => {
    setVisualizerMode((prev) => {
      if (prev === 'bars') return 'wave';
      if (prev === 'wave') return 'particles';
      if (prev === 'particles') return 'circular';
      return 'bars';
    });
  };

  // Sleep Timer countdown ticker
  useEffect(() => {
    if (!sleepTimerMinutes) {
      setRemainingSleepSeconds(null);
      return;
    }

    let secondsLeft = sleepTimerMinutes * 60;
    setRemainingSleepSeconds(secondsLeft);

    const interval = setInterval(() => {
      secondsLeft -= 1;
      setRemainingSleepSeconds(secondsLeft);

      if (secondsLeft <= 0) {
        clearInterval(interval);
        engine.pause();
        setSleepTimerMinutes(null);
        setRemainingSleepSeconds(null);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [sleepTimerMinutes, engine]);

  // Custom song upload handler
  const handleAddCustomSong = (newSong: Song) => {
    setSongs((prev) => [newSong, ...prev]);
    setQueue((prev) => [newSong, ...prev]);
    handlePlaySong(newSong);
  };

  // Custom song delete handler
  const handleDeleteCustomSong = (songId: string) => {
    setSongs((prev) => prev.filter((s) => s.id !== songId));
    setQueue((prev) => prev.filter((s) => s.id !== songId));
    if (currentSong?.id === songId) {
      handleNextTrack();
    }
  };

  // Playlist actions
  const handlePlayPlaylist = (playlist: Playlist, shuffle = false) => {
    const playlistSongs = playlist.songIds
      .map((id) => songs.find((s) => s.id === id))
      .filter((s): s is Song => Boolean(s));

    if (playlistSongs.length === 0) return;

    let targetQueue = [...playlistSongs];
    if (shuffle) {
      targetQueue = targetQueue.sort(() => Math.random() - 0.5);
    }

    setQueue(targetQueue);
    setQueueIndex(0);
    const firstSong = targetQueue[0];
    setCurrentSong(firstSong);
    engine.loadAndPlay(firstSong);
  };

  const handleRemoveSongFromPlaylist = (playlistId: string, songId: string) => {
    setPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id === playlistId) {
          return {
            ...pl,
            songIds: pl.songIds.filter((id) => id !== songId)
          };
        }
        return pl;
      })
    );
  };

  const handleDeletePlaylist = (playlistId: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
    if (selectedPlaylistId === playlistId) {
      setSelectedPlaylistId(null);
      setActiveTab('library');
    }
  };

  const handleSaveQueueAsPlaylist = (title: string) => {
    const newPl: Playlist = {
      id: `playlist-${Date.now()}`,
      title,
      description: 'Créée depuis la file de lecture en cours',
      coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
      songIds: queue.map((s) => s.id),
      createdAt: new Date().toISOString().split('T')[0],
      author: user?.name || 'Vous',
      isCustom: true
    };
    setPlaylists((prev) => [newPl, ...prev]);
    setSelectedPlaylistId(newPl.id);
    setActiveTab('playlist');
    setIsQueueOpen(false);
  };

  // Selected playlist and artist resolution
  const selectedPlaylist = playlists.find((p) => p.id === selectedPlaylistId) || null;
  const selectedArtist = artists.find((a) => a.id === selectedArtistId) || null;

  return (
    <div className={`min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans overflow-hidden ${isMobileView ? 'max-w-md mx-auto my-4 rounded-3xl border-4 border-zinc-800 shadow-2xl h-[92vh]' : 'h-screen'}`}>
      {/* Top Application Layout (Sidebar + Main Stage) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Nav Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (tab !== 'playlist') setSelectedPlaylistId(null);
            if (tab !== 'artist') setSelectedArtistId(null);
          }}
          playlists={playlists}
          selectedPlaylistId={selectedPlaylistId}
          onSelectPlaylist={(id) => {
            setSelectedPlaylistId(id);
            setActiveTab('playlist');
          }}
          onCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
          onOpenUpload={() => setIsUploadOpen(true)}
          isMobileView={isMobileView}
          onToggleMobileView={() => setIsMobileView(!isMobileView)}
          likedCount={songs.filter((s) => s.liked).length}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-zinc-950 overflow-hidden">
          {/* Header */}
          <Header
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            songs={songs}
            onPlaySong={handlePlaySong}
            user={user}
            onOpenAuth={() => setIsAuthOpen(true)}
            onLogout={() => setUser(null)}
            onBack={() => setActiveTab('home')}
            onForward={() => setActiveTab('explore')}
            colorStyle={colorStyle}
            onColorStyleChange={setColorStyle}
          />

          {/* Dynamic Page Router */}
          <main className="flex-1 overflow-y-auto no-scrollbar relative">
            {activeTab === 'home' && (
              <HomePage
                songs={songs}
                playlists={playlists}
                artists={artists}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySong}
                onSelectPlaylist={(id) => {
                  setSelectedPlaylistId(id);
                  setActiveTab('playlist');
                }}
                onSelectArtist={(id) => {
                  setSelectedArtistId(id);
                  setActiveTab('artist');
                }}
                onToggleLike={handleToggleLike}
              />
            )}

            {activeTab === 'explore' && (
              <ExplorePage
                songs={songs}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySong}
                onAddToQueue={(s) => setQueue((prev) => [...prev, s])}
                onToggleLike={handleToggleLike}
              />
            )}

            {activeTab === 'artists' && (
              <ArtistsPage
                artists={artists}
                songs={songs}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySong}
                onSelectArtist={(id) => {
                  setSelectedArtistId(id);
                  setActiveTab('artist');
                }}
                onToggleLike={handleToggleLike}
              />
            )}

            {activeTab === 'library' && (
              <LibraryPage
                songs={songs}
                playlists={playlists}
                albums={albums}
                artists={artists}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySong}
                onSelectPlaylist={(id) => {
                  setSelectedPlaylistId(id);
                  setActiveTab('playlist');
                }}
                onSelectArtist={(id) => {
                  setSelectedArtistId(id);
                  setActiveTab('artist');
                }}
                onCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
                onOpenUpload={() => setIsUploadOpen(true)}
                onToggleLike={handleToggleLike}
                onDeleteCustomSong={handleDeleteCustomSong}
              />
            )}

            {activeTab === 'playlist' && selectedPlaylist && (
              <PlaylistDetailPage
                playlist={selectedPlaylist}
                allSongs={songs}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySong}
                onPlayPlaylist={handlePlayPlaylist}
                onToggleLike={handleToggleLike}
                onRemoveSongFromPlaylist={handleRemoveSongFromPlaylist}
                onDeletePlaylist={handleDeletePlaylist}
                onOpenExplore={() => setActiveTab('explore')}
              />
            )}

            {activeTab === 'artist' && selectedArtist && (
              <ArtistDetailPage
                artist={selectedArtist}
                allSongs={songs}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySong}
                onToggleLike={handleToggleLike}
              />
            )}

            {activeTab === 'architecture' && <ArchitecturePage />}
          </main>
        </div>
      </div>

      {/* Persistent Bottom Player Bar */}
      <PlayerBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        playbackRate={playbackRate}
        repeatMode={repeatMode}
        isShuffled={isShuffled}
        visualizerMode={visualizerMode}
        isQueueOpen={isQueueOpen}
        sleepTimerActive={Boolean(sleepTimerMinutes)}
        onTogglePlay={handleTogglePlay}
        onPrev={handlePrevTrack}
        onNext={handleNextTrack}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onRateChange={handlePlaybackRateChange}
        onToggleRepeat={handleToggleRepeat}
        onToggleShuffle={handleToggleShuffle}
        onToggleVisualizer={handleToggleVisualizerMode}
        onToggleLike={handleToggleLike}
        onOpenFullScreen={() => setIsFullScreenOpen(true)}
        onOpenEqualizer={() => setIsEqualizerOpen(true)}
        onOpenSleepTimer={() => setIsSleepTimerOpen(true)}
        onToggleQueue={() => setIsQueueOpen(!isQueueOpen)}
      />

      {/* Modals & Drawers */}
      <FullScreenPlayer
        isOpen={isFullScreenOpen}
        onClose={() => setIsFullScreenOpen(false)}
        currentSong={currentSong}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        repeatMode={repeatMode}
        isShuffled={isShuffled}
        visualizerMode={visualizerMode}
        onTogglePlay={handleTogglePlay}
        onPrev={handlePrevTrack}
        onNext={handleNextTrack}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleRepeat={handleToggleRepeat}
        onToggleShuffle={handleToggleShuffle}
        onToggleLike={handleToggleLike}
        onOpenEqualizer={() => setIsEqualizerOpen(true)}
        onToggleVisualizerMode={handleToggleVisualizerMode}
      />

      <EqualizerModal
        isOpen={isEqualizerOpen}
        onClose={() => setIsEqualizerOpen(false)}
        settings={eqSettings}
        onUpdateSettings={handleUpdateEqSettings}
      />

      <QueueDrawer
        isOpen={isQueueOpen}
        onClose={() => setIsQueueOpen(false)}
        queue={queue}
        currentIndex={queueIndex}
        onPlaySongAtIndex={(idx) => {
          setQueueIndex(idx);
          const song = queue[idx];
          setCurrentSong(song);
          engine.loadAndPlay(song);
        }}
        onRemoveFromQueue={(idx) => {
          setQueue((prev) => prev.filter((_, i) => i !== idx));
        }}
        onClearQueue={() => {
          if (currentSong) setQueue([currentSong]);
          else setQueue([]);
          setQueueIndex(0);
        }}
        onSaveAsPlaylist={handleSaveQueueAsPlaylist}
      />

      <SleepTimerModal
        isOpen={isSleepTimerOpen}
        onClose={() => setIsSleepTimerOpen(false)}
        timerMinutes={sleepTimerMinutes}
        onSetTimer={(mins) => setSleepTimerMinutes(mins)}
        remainingSeconds={remainingSleepSeconds}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(u) => setUser(u)}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddCustomSong={handleAddCustomSong}
      />

      <CreatePlaylistModal
        isOpen={isCreatePlaylistOpen}
        onClose={() => setIsCreatePlaylistOpen(false)}
        onCreatePlaylist={(pl) => {
          setPlaylists((prev) => [pl, ...prev]);
          setSelectedPlaylistId(pl.id);
          setActiveTab('playlist');
        }}
        defaultSongIds={queue.map((s) => s.id)}
      />
    </div>
  );
}
