import React from 'react';
import { ActiveTab, Playlist } from '../../types';
import { Logo } from './Logo';
import {
  Home,
  Compass,
  Library,
  Heart,
  PlusCircle,
  Upload,
  Code2,
  Smartphone,
  Monitor,
  Users
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  playlists: Playlist[];
  selectedPlaylistId: string | null;
  onSelectPlaylist: (id: string) => void;
  onCreatePlaylist: () => void;
  onOpenUpload: () => void;
  isMobileView: boolean;
  onToggleMobileView: () => void;
  likedCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  playlists,
  selectedPlaylistId,
  onSelectPlaylist,
  onCreatePlaylist,
  onOpenUpload,
  isMobileView,
  onToggleMobileView,
  likedCount
}) => {
  return (
    <aside
      id="main-sidebar"
      className="w-64 bg-zinc-950 border-r border-zinc-800/80 flex flex-col justify-between p-4 select-none shrink-0 h-full overflow-hidden"
    >
      {/* Top: Logo & Main Navigation */}
      <div className="space-y-6">
        {/* App Logo */}
        <div className="flex items-center justify-between px-2">
          <div
            onClick={() => onSelectTab('home')}
            className="cursor-pointer"
          >
            <Logo size="medium" variant="full" />
          </div>
        </div>

        {/* Primary Nav Links */}
        <nav className="space-y-1">
          <button
            id="nav-home-btn"
            onClick={() => onSelectTab('home')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'home'
                ? 'bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary-border)] font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Accueil</span>
          </button>

          <button
            id="nav-explore-btn"
            onClick={() => onSelectTab('explore')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'explore'
                ? 'bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary-border)] font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span>Explorer</span>
          </button>

          <button
            id="nav-artists-btn"
            onClick={() => onSelectTab('artists')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'artists'
                ? 'bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary-border)] font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Users className="w-5 h-5 text-[var(--primary)]" />
            <span className="flex-1 text-left">Artistes</span>
          </button>

          <button
            id="nav-library-btn"
            onClick={() => onSelectTab('library')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'library'
                ? 'bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary-border)] font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Library className="w-5 h-5" />
            <span>Ma Bibliothèque</span>
          </button>

          <button
            id="nav-architecture-btn"
            onClick={() => onSelectTab('architecture')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'architecture'
                ? 'bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary-border)] font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Code2 className="w-5 h-5 text-[var(--primary)]" />
            <span>Architecture & API</span>
          </button>
        </nav>

        {/* Quick Actions */}
        <div className="pt-2 space-y-1 border-t border-zinc-800/80">
          <button
            id="create-playlist-sidebar-btn"
            onClick={onCreatePlaylist}
            className="w-full flex items-center gap-3 px-3 py-2 text-zinc-300 hover:text-white hover:bg-zinc-900/60 rounded-xl text-xs font-medium transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-[var(--primary)]" />
            <span>Créer une playlist</span>
          </button>

          <button
            id="liked-songs-sidebar-btn"
            onClick={() => onSelectTab('library')}
            className="w-full flex items-center justify-between px-3 py-2 text-zinc-300 hover:text-white hover:bg-zinc-900/60 rounded-xl text-xs font-medium transition-colors"
          >
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-[var(--primary)] fill-[var(--primary)]" />
              <span>Titres aimés</span>
            </div>
            <span className="text-[11px] font-mono text-zinc-500">{likedCount}</span>
          </button>

          <button
            id="upload-audio-sidebar-btn"
            onClick={onOpenUpload}
            className="w-full flex items-center gap-3 px-3 py-2 text-zinc-300 hover:text-white hover:bg-zinc-900/60 rounded-xl text-xs font-medium transition-colors"
          >
            <Upload className="w-4 h-4 text-[var(--primary)]" />
            <span>Importer un fichier audio</span>
          </button>
        </div>
      </div>

      {/* Middle: User Playlists scrollable list */}
      <div className="flex-1 overflow-y-auto my-4 py-2 border-t border-zinc-800/60 space-y-1">
        <div className="px-3 pb-1 text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
          Playlists
        </div>
        {playlists.map((pl) => {
          const isSelected = activeTab === 'playlist' && selectedPlaylistId === pl.id;
          return (
            <button
              key={pl.id}
              onClick={() => onSelectPlaylist(pl.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs truncate transition-colors ${
                isSelected
                  ? 'bg-zinc-800 text-[var(--primary)] font-semibold border-l-2 border-[var(--primary)] pl-2.5'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
              }`}
            >
              {pl.title}
            </button>
          );
        })}
      </div>

      {/* Bottom: Mobile View Simulator & Engine Info */}
      <div className="pt-3 border-t border-zinc-800/80 space-y-2">
        <button
          id="toggle-mobile-mode-btn"
          onClick={onToggleMobileView}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium rounded-xl border border-zinc-800 transition-colors"
        >
          {isMobileView ? (
            <>
              <Monitor className="w-3.5 h-3.5 text-[var(--primary)]" /> Mode Bureau
            </>
          ) : (
            <>
              <Smartphone className="w-3.5 h-3.5 text-[var(--primary)]" /> Simulation Mobile
            </>
          )}
        </button>

        <div className="px-2 py-1.5 bg-zinc-900/40 rounded-lg border border-zinc-800/50 text-[10px] text-zinc-400 flex items-center justify-between font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--primary)]"></span>
            <span className="text-white font-bold">MusicFlow</span>
          </span>
          <span className="text-zinc-400">DSP 320k</span>
        </div>
      </div>
    </aside>
  );
};
