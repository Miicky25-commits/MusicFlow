import React, { useState } from 'react';
import { Playlist } from '../../types';
import { PlusCircle, X, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CreatePlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePlaylist: (playlist: Playlist) => void;
  defaultSongIds?: string[];
}

const SOLID_COVERS = [
  { label: 'Ambre Studio', cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80' },
  { label: 'Gold Acoustic', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80' },
  { label: 'Émeraude Live', cover: 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=600&auto=format&fit=crop&q=80' },
  { label: 'Indigo Nuit', cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80' }
];

export const CreatePlaylistModal: React.FC<CreatePlaylistModalProps> = ({
  isOpen,
  onClose,
  onCreatePlaylist,
  defaultSongIds = []
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedStyleIndex, setSelectedStyleIndex] = useState(0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const style = SOLID_COVERS[selectedStyleIndex];
    const newPlaylist: Playlist = {
      id: `playlist-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || 'Playlist créée par l’utilisateur',
      coverUrl: style.cover,
      songIds: defaultSongIds,
      createdAt: new Date().toISOString().split('T')[0],
      author: 'Vous',
      isCustom: true
    };

    onCreatePlaylist(newPlaylist);

    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div
        id="create-playlist-modal-content"
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl p-6 sm:p-8 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] text-white mx-auto flex items-center justify-center mb-3 shadow-lg">
            <PlusCircle className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Nouvelle Playlist</h2>
          <p className="text-xs text-zinc-400 mt-1">Personnalisez le titre, la description et la pochette</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-zinc-400 block mb-1">Titre de la playlist *</label>
            <input
              type="text"
              required
              placeholder="Ex: Mes Favoris, Soirée Électro, Vibes..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-[var(--primary)] rounded-xl text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-400 block mb-1">Description (optionnelle)</label>
            <textarea
              placeholder="Ajoutez quelques mots sur cette sélection..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full px-3.5 py-2 bg-zinc-950 border border-zinc-800 focus:border-[var(--primary)] rounded-xl text-xs text-white focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-400 block mb-2">Choix de la Pochette</label>
            <div className="grid grid-cols-4 gap-2">
              {SOLID_COVERS.map((style, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedStyleIndex(idx)}
                  className={`aspect-square rounded-xl overflow-hidden cursor-pointer relative border-2 transition-all ${
                    selectedStyleIndex === idx ? 'border-[var(--primary)] scale-105 shadow-md' : 'border-zinc-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={style.cover} alt={style.label} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-xl transition-colors"
            >
              Annuler
            </button>
            <button
              id="confirm-create-playlist-btn"
              type="submit"
              className="flex-1 py-2.5 bg-[var(--primary)] hover:opacity-90 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Créer la playlist</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
