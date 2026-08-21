import React, { useState } from 'react';
import { Song } from '../../types';
import { Upload, Music, X, Sparkles, FileAudio } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCustomSong: (song: Song) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onAddCustomSong }) => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('Personnel');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      const cleanName = selected.name.replace(/\.[^/.]+$/, '');
      if (!title) setTitle(cleanName);
      if (!artist) setArtist('Artiste Local');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selected = e.dataTransfer.files[0];
      setFile(selected);
      const cleanName = selected.name.replace(/\.[^/.]+$/, '');
      if (!title) setTitle(cleanName);
      if (!artist) setArtist('Artiste Local');
    }
  };

  const handleSave = () => {
    if (!file || !title) return;
    setIsProcessing(true);

    const objectUrl = URL.createObjectURL(file);

    const tempAudio = new Audio();
    tempAudio.src = objectUrl;
    tempAudio.onloadedmetadata = () => {
      const duration = Math.round(tempAudio.duration) || 180;
      const newSong: Song = {
        id: `upload-${Date.now()}`,
        title: title.trim(),
        artist: (artist || 'Artiste Local').trim(),
        album: 'Imports Personnels',
        coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
        audioUrl: objectUrl,
        duration,
        genre: genre || 'Audio',
        bpm: 120,
        releaseYear: new Date().getFullYear(),
        plays: 1,
        liked: true,
        isCustomUpload: true,
        lyrics: [
          { time: 0, text: '♪ (Fichier audio local importé)' },
          { time: 10, text: `Lecture de : ${title}` }
        ]
      };

      onAddCustomSong(newSong);
      setIsProcessing(false);
      onClose();
    };

    tempAudio.onerror = () => {
      const newSong: Song = {
        id: `upload-${Date.now()}`,
        title: title.trim(),
        artist: (artist || 'Artiste Local').trim(),
        album: 'Imports Personnels',
        coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
        audioUrl: objectUrl,
        duration: 180,
        genre: genre || 'Audio',
        bpm: 120,
        releaseYear: new Date().getFullYear(),
        plays: 1,
        liked: true,
        isCustomUpload: true
      };
      onAddCustomSong(newSong);
      setIsProcessing(false);
      onClose();
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div
        id="upload-modal-content"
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
            <Upload className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Importer un fichier audio</h2>
          <p className="text-xs text-zinc-400 mt-1">MP3, WAV, FLAC, M4A ou OGG pour lecture instantanée</p>
        </div>

        {/* Drag and Drop Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="border-2 border-dashed border-zinc-700 hover:border-[var(--primary)] rounded-2xl p-6 text-center cursor-pointer transition-colors bg-zinc-950/40 relative mb-4"
        >
          <input
            id="audio-file-input"
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          {file ? (
            <div className="flex items-center justify-center gap-2 text-[var(--primary)] text-xs font-semibold">
              <FileAudio className="w-5 h-5 shrink-0" />
              <span className="truncate max-w-[220px]">{file.name}</span>
            </div>
          ) : (
            <div className="space-y-1">
              <Music className="w-8 h-8 text-zinc-500 mx-auto mb-1" />
              <p className="text-xs font-semibold text-zinc-300">Glissez-déposez ou cliquez pour parcourir</p>
              <p className="text-[11px] text-zinc-500">Formats supportés jusqu’à 100 Mo</p>
            </div>
          )}
        </div>

        {/* Metadata Inputs */}
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-zinc-400 block mb-1">Titre du morceau</label>
            <input
              type="text"
              placeholder="Ex: Mon Morceau Favori"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1">Artiste</label>
              <input
                type="text"
                placeholder="Ex: Artiste"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1">Genre</label>
              <input
                type="text"
                placeholder="Ex: Electro, Pop..."
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-xl transition-colors"
          >
            Annuler
          </button>
          <button
            id="confirm-upload-audio-btn"
            onClick={handleSave}
            disabled={!file || !title || isProcessing}
            className="flex-1 py-2.5 bg-[var(--primary)] hover:opacity-90 disabled:opacity-40 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isProcessing ? 'Traitement...' : 'Ajouter à la bibliothèque'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
