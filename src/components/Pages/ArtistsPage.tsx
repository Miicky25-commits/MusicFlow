import React, { useState } from 'react';
import { Artist, Song } from '../../types';
import {
  Sparkles,
  Flame,
  X,
  Play,
  ExternalLink,
  Users,
  Disc3,
  TrendingUp
} from 'lucide-react';

interface ArtistsPageProps {
  artists: Artist[];
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onSelectArtist: (id: string) => void;
  onToggleLike: (songId: string) => void;
}

type ArtistCategory = 'all' | 'afrobeat' | 'electro' | 'soul' | 'pop';

export const ArtistsPage: React.FC<ArtistsPageProps> = ({
  artists,
  songs,
  currentSong,
  isPlaying,
  onPlaySong,
  onSelectArtist,
  onToggleLike
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ArtistCategory>('all');
  const [activeModalArtist, setActiveModalArtist] = useState<Artist | null>(null);

  // Category filter tabs
  const categories = [
    { id: 'all' as ArtistCategory, label: 'Tous les Artistes', icon: '🎵' },
    { id: 'afrobeat' as ArtistCategory, label: 'Afrobeats & Groove', icon: '🔥' },
    { id: 'electro' as ArtistCategory, label: 'Electro & Synthwave', icon: '⚡' },
    { id: 'soul' as ArtistCategory, label: 'Neo-Soul & R&B', icon: '✨' },
    { id: 'pop' as ArtistCategory, label: 'Acoustique & Indie', icon: '🎸' },
  ];

  // Filtered artists
  const filteredArtists = artists.filter((artist) => {
    if (selectedCategory === 'all') return true;
    return artist.category === selectedCategory;
  });

  // Calculate statistics
  const totalStreams = songs.reduce((acc, s) => acc + (s.plays || 0), 0);
  const totalMonthlyListeners = artists.reduce((acc, a) => acc + a.monthlyListeners, 0);
  const topTrendingSongs = [...songs].sort((a, b) => (b.plays || 0) - (a.plays || 0)).slice(0, 5);

  return (
    <div className="artists-section p-6 sm:p-10 max-w-7xl mx-auto pb-32 animate-fade-in">
      {/* Header Section */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full badge-solid text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Catalogue Officiel & Artistes En Vedette</span>
        </div>
        
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Artistes & Créateurs Musicaux
        </h1>
        
        <p className="text-sm sm:text-base text-zinc-400">
          Découvrez les profils, univers sonores et discographies complètes des créateurs sur la plateforme MusicFlow.
        </p>
      </div>

      {/* 1. STATS BAR */}
      <div className="stats-bar-solid">
        <div className="stat-item">
          <span className="stat-number">{artists.length}+</span>
          <span className="stat-label">Artistes Actifs</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{(totalMonthlyListeners / 1000000).toFixed(1)}M</span>
          <span className="stat-label">Auditeurs Mensuels</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{(totalStreams / 1000000).toFixed(1)}M</span>
          <span className="stat-label">Écoutes Globales</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">24-bit</span>
          <span className="stat-label">Audio Hi-Fi Master</span>
        </div>
      </div>

      {/* 2. TABS FILTRES PAR UNIVERS */}
      <div className="tabs-container-solid">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`tab-btn-solid ${isActive ? 'active' : ''}`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. GRILLE DES ARTISTES */}
      <div className="artists-grid-solid">
        {filteredArtists.map((artist) => (
          <div
            key={artist.id}
            onClick={() => setActiveModalArtist(artist)}
            className="artist-card-solid group"
          >
            <div>
              {/* Header: Emoji & Certified Badge */}
              <div className="artist-header-solid">
                <span className="text-2xl">{artist.emoji || '🎵'}</span>
                <span className="badge-neutral text-[11px]">Artiste Vérifié</span>
              </div>

              {/* Artist Image */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-3 border border-zinc-800">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end p-3 opacity-90">
                  <span className="text-[11px] font-mono text-white flex items-center gap-1.5 bg-black/70 px-2.5 py-1 rounded-full border border-zinc-700">
                    <Users className="w-3.5 h-3.5 text-[var(--primary)]" />
                    {(artist.monthlyListeners / 1000000).toFixed(1)}M auditeurs
                  </span>
                </div>
              </div>

              {/* Name & Genre */}
              <h3 className="artist-name-solid">
                {artist.name}
              </h3>
              <p className="artist-genre-solid">
                {artist.genres.join(' • ')}
              </p>

              {/* Hits Tags */}
              {artist.hits && artist.hits.length > 0 && (
                <div className="flex flex-wrap gap-1.5 my-2">
                  {artist.hits.slice(0, 3).map((hit, idx) => (
                    <span key={idx} className="hit-tag-solid">
                      {hit}
                    </span>
                  ))}
                </div>
              )}

              {/* Bio snippet */}
              <p className="text-xs text-zinc-400 line-clamp-2 my-2 leading-relaxed">
                {artist.bio}
              </p>
            </div>

            {/* Social Links & Action Button */}
            <div className="mt-3">
              {artist.socials && (
                <div className="flex flex-wrap gap-1.5 mb-3" onClick={(e) => e.stopPropagation()}>
                  {artist.socials.spotify && (
                    <a
                      href={artist.socials.spotify}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link-solid"
                    >
                      Spotify
                    </a>
                  )}
                  {artist.socials.youtube && (
                    <a
                      href={artist.socials.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link-solid"
                    >
                      YouTube
                    </a>
                  )}
                  {artist.socials.instagram && (
                    <a
                      href={artist.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link-solid"
                    >
                      Instagram
                    </a>
                  )}
                </div>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectArtist(artist.id);
                }}
                className="w-full py-2 bg-zinc-900 hover:bg-[var(--primary)] text-zinc-300 hover:text-white rounded-xl text-xs font-bold border border-zinc-800 hover:border-transparent transition-all flex items-center justify-center gap-2"
              >
                <Disc3 className="w-3.5 h-3.5" />
                <span>Voir le profil & Discographie</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 4. TENDANCES ET CLASSEMENTS */}
      <div className="trending-section-solid">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 text-[var(--primary)] font-bold text-xs uppercase tracking-wider mb-1">
            <Flame className="w-4 h-4" /> Hit-Parade Global
          </div>
          <h3 className="text-2xl font-bold text-white">Titres les plus écoutés</h3>
          <p className="text-xs text-zinc-400 mt-1">
            Classement basé sur le volume total des sessions de streaming en ligne.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {topTrendingSongs.map((song, index) => (
            <div
              key={song.id}
              onClick={() => onPlaySong(song)}
              className="trending-card-solid flex items-center gap-3.5 hover:border-zinc-700 cursor-pointer group transition-colors"
            >
              <span className="text-sm font-bold text-[var(--primary)] font-mono min-w-[20px]">
                {index + 1}
              </span>
              <img
                src={song.coverUrl}
                alt={song.title}
                className="w-11 h-11 rounded-lg object-cover shadow shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate group-hover:text-[var(--primary)]">
                  {song.title}
                </p>
                <p className="text-[11px] text-zinc-400 truncate">{song.artist}</p>
              </div>
              <span className="text-xs font-mono text-zinc-400">
                {song.plays ? `${(song.plays / 1000).toFixed(0)}k` : ''}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. MODAL ARTISTE DÉTAILLÉ */}
      {activeModalArtist && (
        <div
          className="artist-modal-overlay"
          onClick={() => setActiveModalArtist(null)}
        >
          <div
            className="artist-modal-content animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveModalArtist(null)}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl">{activeModalArtist.emoji || '🎵'}</span>
              <div>
                <h2 className="text-xl font-bold text-white">{activeModalArtist.name}</h2>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">
                  {(activeModalArtist.monthlyListeners / 1000000).toFixed(2)} millions d'auditeurs/mois
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="space-y-4">
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg border border-zinc-800">
                <img
                  src={activeModalArtist.banner || activeModalArtist.image}
                  alt={activeModalArtist.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-sm text-zinc-300 leading-relaxed">
                <p>{activeModalArtist.bio}</p>
              </div>

              {/* Top Hits in Modal */}
              {activeModalArtist.hits && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Succès Phares
                  </h4>
                  <div className="space-y-1">
                    {activeModalArtist.hits.map((hit, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          const matchingSong = songs.find(s => s.title.toLowerCase().includes(hit.toLowerCase()) || s.artist.toLowerCase().includes(activeModalArtist.name.toLowerCase()));
                          if (matchingSong) {
                            onPlaySong(matchingSong);
                          } else if (songs[0]) {
                            onPlaySong(songs[0]);
                          }
                        }}
                        className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 cursor-pointer text-xs text-zinc-200"
                      >
                        <span className="font-mono text-[var(--primary)] font-bold mr-2">#{idx + 1}</span>
                        <span className="flex-1 font-medium">{hit}</span>
                        <Play className="w-3.5 h-3.5 text-zinc-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Social Links */}
              {activeModalArtist.socials && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Plateformes & Réseaux
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalArtist.socials.spotify && (
                      <a href={activeModalArtist.socials.spotify} target="_blank" rel="noreferrer" className="social-link-solid">
                        Spotify <ExternalLink className="w-3 h-3 ml-1 inline" />
                      </a>
                    )}
                    {activeModalArtist.socials.youtube && (
                      <a href={activeModalArtist.socials.youtube} target="_blank" rel="noreferrer" className="social-link-solid">
                        YouTube <ExternalLink className="w-3 h-3 ml-1 inline" />
                      </a>
                    )}
                    {activeModalArtist.socials.instagram && (
                      <a href={activeModalArtist.socials.instagram} target="_blank" rel="noreferrer" className="social-link-solid">
                        Instagram <ExternalLink className="w-3 h-3 ml-1 inline" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* View Full Page Button */}
              <button
                onClick={() => {
                  onSelectArtist(activeModalArtist.id);
                  setActiveModalArtist(null);
                }}
                className="btn-primary-solid w-full mt-2"
              >
                <span>Accéder à la discographie complète</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
