import React from 'react';
import { EqualizerSettings } from '../../types';
import { Sliders, Volume2, Sparkles, X, RotateCcw } from 'lucide-react';

interface EqualizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: EqualizerSettings;
  onUpdateSettings: (newSettings: EqualizerSettings) => void;
}

const PRESETS: { id: EqualizerSettings['preset']; label: string; bands: EqualizerSettings['bands']; bass: number }[] = [
  { id: 'flat', label: 'Linéaire (Flat)', bands: { '60Hz': 0, '250Hz': 0, '1kHz': 0, '4kHz': 0, '16kHz': 0 }, bass: 0 },
  { id: 'bass_boost', label: 'Bass Boost 💥', bands: { '60Hz': 7, '250Hz': 4, '1kHz': 0, '4kHz': 2, '16kHz': 3 }, bass: 8 },
  { id: 'electronic', label: 'Électro & Synth ⚡', bands: { '60Hz': 5, '250Hz': 2, '1kHz': -1, '4kHz': 4, '16kHz': 6 }, bass: 6 },
  { id: 'rock', label: 'Rock & Guitare 🎸', bands: { '60Hz': 4, '250Hz': 3, '1kHz': 1, '4kHz': 3, '16kHz': 5 }, bass: 4 },
  { id: 'vocal', label: 'Vocal & Podcast 🎙️', bands: { '60Hz': -2, '250Hz': 1, '1kHz': 5, '4kHz': 4, '16kHz': 2 }, bass: 1 },
  { id: 'acoustic', label: 'Acoustique & Folk 🌿', bands: { '60Hz': 2, '250Hz': 3, '1kHz': 2, '4kHz': 4, '16kHz': 4 }, bass: 2 },
  { id: 'jazz', label: 'Jazz & Chaleur 🎷', bands: { '60Hz': 3, '250Hz': 2, '1kHz': 1, '4kHz': 2, '16kHz': 1 }, bass: 3 }
];

export const EqualizerModal: React.FC<EqualizerModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
  if (!isOpen) return null;

  const handleBandChange = (freq: keyof EqualizerSettings['bands'], val: number) => {
    onUpdateSettings({
      ...settings,
      preset: 'flat', // custom
      bands: {
        ...settings.bands,
        [freq]: val
      }
    });
  };

  const handlePresetSelect = (preset: typeof PRESETS[0]) => {
    onUpdateSettings({
      ...settings,
      preset: preset.id,
      bands: { ...preset.bands },
      bassBoost: preset.bass
    });
  };

  const resetFlat = () => {
    onUpdateSettings({
      enabled: true,
      preset: 'flat',
      bands: { '60Hz': 0, '250Hz': 0, '1kHz': 0, '4kHz': 0, '16kHz': 0 },
      bassBoost: 0,
      spatial: 0
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div
        id="equalizer-modal-content"
        className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 relative overflow-hidden"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Égaliseur Graphique 5 Bandes
              </h2>
              <p className="text-xs text-zinc-400">Traitement audio matériel Web Audio API DSP</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Toggle On/Off */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                id="eq-toggle-checkbox"
                type="checkbox"
                checked={settings.enabled}
                onChange={(e) => onUpdateSettings({ ...settings, enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
            <button
              id="close-equalizer-btn"
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Presets Bar */}
        <div className="my-5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Profils prédéfinis</span>
            <button
              id="reset-eq-btn"
              onClick={resetFlat}
              className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => {
              const isSelected = settings.preset === p.id;
              return (
                <button
                  key={p.id}
                  id={`preset-${p.id}`}
                  onClick={() => handlePresetSelect(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 ring-1 ring-purple-400'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Vertical Sliders */}
        <div className="bg-zinc-950/70 border border-zinc-800/80 rounded-xl p-5 mb-5">
          <div className="flex justify-between items-center h-48 px-2">
            {(Object.keys(settings.bands) as (keyof EqualizerSettings['bands'])[]).map((freq) => {
              const val = settings.bands[freq];
              return (
                <div key={freq} className="flex flex-col items-center h-full justify-between w-14">
                  <span className="text-[11px] font-mono text-purple-400 font-semibold">
                    {val > 0 ? `+${val}` : val} dB
                  </span>
                  <div className="relative flex items-center justify-center h-32">
                    <input
                      id={`eq-slider-${freq}`}
                      type="range"
                      min="-12"
                      max="12"
                      step="1"
                      value={val}
                      disabled={!settings.enabled}
                      onChange={(e) => handleBandChange(freq, parseFloat(e.target.value))}
                      className="w-32 h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 -rotate-90 origin-center disabled:opacity-40"
                    />
                  </div>
                  <span className="text-xs font-medium text-zinc-400">{freq}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Extra enhancements: Bass Boost & Spatial Reverb */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-cyan-400" /> Bass Boost
              </span>
              <span className="text-xs font-mono text-cyan-400 font-bold">{settings.bassBoost * 10}%</span>
            </div>
            <input
              id="bass-boost-slider"
              type="range"
              min="0"
              max="10"
              step="1"
              value={settings.bassBoost}
              disabled={!settings.enabled}
              onChange={(e) => onUpdateSettings({ ...settings, bassBoost: parseInt(e.target.value, 10) })}
              className="w-full h-1.5 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-40"
            />
          </div>

          <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-pink-400" /> Clarté & Spatiale
              </span>
              <span className="text-xs font-mono text-pink-400 font-bold">{settings.spatial * 10}%</span>
            </div>
            <input
              id="spatial-slider"
              type="range"
              min="0"
              max="10"
              step="1"
              value={settings.spatial}
              disabled={!settings.enabled}
              onChange={(e) => onUpdateSettings({ ...settings, spatial: parseInt(e.target.value, 10) })}
              className="w-full h-1.5 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-pink-400 disabled:opacity-40"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex justify-end">
          <button
            id="apply-equalizer-btn"
            onClick={onClose}
            className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-purple-600/30 transition-all"
          >
            Appliquer & Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
