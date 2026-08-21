import React from 'react';
import { Moon, Clock, X, Check } from 'lucide-react';

interface SleepTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  timerMinutes: number | null;
  onSetTimer: (minutes: number | null) => void;
  remainingSeconds: number | null;
}

const TIMER_OPTIONS = [
  { label: 'Désactiver le minuteur', minutes: null },
  { label: '5 minutes', minutes: 5 },
  { label: '15 minutes', minutes: 15 },
  { label: '30 minutes', minutes: 30 },
  { label: '45 minutes', minutes: 45 },
  { label: '1 heure (60 min)', minutes: 60 },
  { label: 'Fin du morceau actuel', minutes: -1 }, // -1 represents end of track
];

export const SleepTimerModal: React.FC<SleepTimerModalProps> = ({
  isOpen,
  onClose,
  timerMinutes,
  onSetTimer,
  remainingSeconds
}) => {
  if (!isOpen) return null;

  const formatRemaining = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div
        id="sleep-timer-modal-content"
        className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-5"
      >
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-indigo-400">
            <Moon className="w-5 h-5" />
            <h3 className="font-bold text-white text-base">Minuteur de veille</h3>
          </div>
          <button
            id="close-sleep-timer-btn"
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {remainingSeconds !== null && remainingSeconds > 0 && (
          <div className="my-3 p-3 bg-indigo-950/40 border border-indigo-500/30 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-indigo-300">
              <Clock className="w-4 h-4 animate-pulse" />
              <span>Arrêt automatique dans :</span>
            </div>
            <span className="text-sm font-mono font-bold text-indigo-400">
              {formatRemaining(remainingSeconds)}
            </span>
          </div>
        )}

        <div className="my-4 space-y-1.5">
          {TIMER_OPTIONS.map((opt, i) => {
            const isSelected = timerMinutes === opt.minutes;
            return (
              <button
                key={i}
                id={`sleep-opt-${opt.minutes ?? 'off'}`}
                onClick={() => {
                  onSetTimer(opt.minutes);
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                    : 'text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 text-indigo-400" />}
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-xl transition-colors"
        >
          Fermer
        </button>
      </div>
    </div>
  );
};
