import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, Song, ColorStyle } from '../../types';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  Sparkles,
  ShieldCheck,
  X,
  Play,
  Palette,
  Check
} from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  songs: Song[];
  onPlaySong: (song: Song) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onBack?: () => void;
  onForward?: () => void;
  colorStyle: ColorStyle;
  onColorStyleChange: (style: ColorStyle) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  songs,
  onPlaySong,
  user,
  onOpenAuth,
  onLogout,
  onBack,
  onForward,
  colorStyle,
  onColorStyleChange
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<HTMLDivElement | null>(null);

  const searchResults = searchQuery.trim()
    ? songs.filter(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.genre.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setShowThemeMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themeOptions: { id: ColorStyle; name: string; hex: string; desc: string }[] = [
    { id: 'amber', name: 'Ambre Doré', hex: '#F59E0B', desc: 'Chaleureux & Épuré' },
    { id: 'emerald', name: 'Émeraude Studio', hex: '#10B981', desc: 'Naturel & Précis' },
    { id: 'indigo', name: 'Indigo Nuit', hex: '#6366F1', desc: 'Hi-Fi & Profond' },
  ];

  return (
    <header className="h-16 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/80 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 select-none">
      {/* Left: History Nav & Search Bar */}
      <div className="flex items-center gap-3 sm:gap-6 flex-1 max-w-2xl">
        <div className="hidden sm:flex items-center gap-1">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Page précédente"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onForward}
            className="p-1.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Page suivante"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Global Search Bar */}
        <div ref={searchRef} className="relative flex-1 max-w-md">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
            <input
              id="global-search-input"
              type="text"
              placeholder="Rechercher des titres, artistes, playlists..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="w-full pl-9 pr-8 py-2 bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 focus:border-[var(--primary)] rounded-full text-xs text-white placeholder-zinc-500 focus:outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-zinc-500 hover:text-zinc-300 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-900/95 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-2 z-50 animate-fade-in backdrop-blur-xl">
              <div className="px-3 py-1 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                Résultats instantanés
              </div>
              {searchResults.map((song) => (
                <div
                  key={song.id}
                  onClick={() => {
                    onPlaySong(song);
                    setIsSearchFocused(false);
                  }}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-800/80 cursor-pointer group transition-colors"
                >
                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-9 h-9 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate group-hover:text-[var(--primary)]">
                      {song.title}
                    </p>
                    <p className="text-[11px] text-zinc-400 truncate">{song.artist}</p>
                  </div>
                  <button className="p-1.5 bg-[var(--primary)] text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Theme Selector, Audio Quality Badge & User Account */}
      <div className="flex items-center gap-3">
        {/* 3 Color Styles Selector Menu */}
        <div ref={themeRef} className="relative">
          <button
            id="theme-style-selector-btn"
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-full text-xs font-semibold text-zinc-300 transition-colors"
            title="Choisir le style de couleur"
          >
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: themeOptions.find(t => t.id === colorStyle)?.hex || '#F59E0B' }}
            />
            <span className="hidden sm:inline">
              {themeOptions.find(t => t.id === colorStyle)?.name || 'Style'}
            </span>
            <Palette className="w-3.5 h-3.5 text-zinc-400" />
          </button>

          {showThemeMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-2.5 z-50 animate-fade-in">
              <div className="px-2.5 py-1.5 mb-1 border-b border-zinc-800">
                <p className="text-xs font-bold text-white">3 Propositions de styles</p>
                <p className="text-[11px] text-zinc-400">Couleurs uniques & épurées</p>
              </div>

              <div className="space-y-1">
                {themeOptions.map((opt) => {
                  const isSelected = colorStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        onColorStyleChange(opt.id);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                        isSelected
                          ? 'bg-zinc-800 border border-zinc-700 text-white'
                          : 'hover:bg-zinc-800/60 text-zinc-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                          style={{ backgroundColor: opt.hex }}
                        />
                        <div>
                          <p className="text-xs font-semibold leading-tight">{opt.name}</p>
                          <p className="text-[10px] text-zinc-400">{opt.desc}</p>
                        </div>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[var(--primary)]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Hi-Fi Lossless badge solid */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300 text-[11px] font-medium font-mono">
          <Sparkles className="w-3 h-3 text-[var(--primary)]" />
          <span>Hi-Fi FLAC 24-bit</span>
        </div>

        {/* User Account / Profile Menu */}
        {user ? (
          <div className="relative">
            <button
              id="user-profile-menu-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 p-1 pr-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover border border-[var(--primary)]"
              />
              <span className="text-xs font-medium text-white max-w-[100px] truncate hidden sm:block">
                {user.name}
              </span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50 animate-fade-in">
                <div className="p-3 border-b border-zinc-800/80">
                  <p className="text-xs font-bold text-white truncate">{user.name}</p>
                  <p className="text-[11px] text-zinc-400 truncate">{user.email}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[var(--primary)] font-semibold uppercase">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Abonnement {user.plan}</span>
                  </div>
                </div>
                <div className="pt-1">
                  <button
                    onClick={() => {
                      onLogout();
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/30 rounded-xl transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            id="login-header-btn"
            onClick={onOpenAuth}
            className="btn-primary-solid"
          >
            <User className="w-3.5 h-3.5" />
            <span>Connexion</span>
          </button>
        )}
      </div>
    </header>
  );
};
