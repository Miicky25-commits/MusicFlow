import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { User, Lock, Mail, X, Sparkles, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const body = isRegister ? { username, email, password } : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Erreur d’authentification');
      }

      const userData: UserProfile = {
        id: json.data.user.id || 'user-1',
        name: json.data.user.username || 'Utilisateur',
        email: json.data.user.email || email,
        avatar: json.data.user.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
        plan: 'Premium Hi-Fi',
        streamingQuality: '320kbps',
        theme: 'dark'
      };

      onLoginSuccess(userData);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur réseau');
    } finally {
      setLoading(false);
    }
  };

  const useDemoAccount = () => {
    const demoUser: UserProfile = {
      id: 'demo-user-1',
      name: 'Alex Vance',
      email: 'alex@musicflow.io',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      plan: 'Premium Hi-Fi',
      streamingQuality: 'Lossless FLAC',
      theme: 'dark'
    };
    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div
        id="auth-modal-content"
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl p-6 sm:p-8 relative overflow-hidden"
      >
        <button
          id="close-auth-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] text-white mx-auto flex items-center justify-center mb-3 shadow-lg">
            <User className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {isRegister ? 'Créer un compte MusicFlow' : 'Connexion à votre espace'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Profitez du streaming audio haute fidélité sans interruption
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="text-xs font-semibold text-zinc-400 block mb-1">Nom d'utilisateur</label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-zinc-500 absolute left-3" />
                <input
                  type="text"
                  required
                  placeholder="Ex: DJ Neon"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-[var(--primary)] rounded-xl text-xs text-white focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-zinc-400 block mb-1">Adresse Email</label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-zinc-500 absolute left-3" />
              <input
                type="email"
                required
                placeholder="votre.email@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-[var(--primary)] rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-400 block mb-1">Mot de passe</label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-[var(--primary)] rounded-xl text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[var(--primary)] hover:opacity-90 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? 'Chargement...' : isRegister ? 'Créer mon compte' : 'Se connecter'}</span>
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-zinc-800 space-y-3 text-center">
          <button
            onClick={useDemoAccount}
            className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--primary)]" />
            <span>Utiliser le compte Démo Premium Hi-Fi</span>
          </button>

          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-zinc-400 hover:text-white transition-colors"
          >
            {isRegister ? 'Vous avez déjà un compte ? Se connecter' : 'Pas encore de compte ? S’inscrire'}
          </button>
        </div>
      </div>
    </div>
  );
};
