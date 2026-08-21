import React from 'react';
import './Logo.css';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'full' | 'icon' | 'compact';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'medium',
  variant = 'full',
  showSubtitle = true,
  className = ''
}) => {
  // Dimensions selon la taille
  const sizeMap = {
    small: { width: 32, height: 32, iconSize: 28 },
    medium: { width: 44, height: 44, iconSize: 40 },
    large: { width: 64, height: 64, iconSize: 58 }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`musicflow-logo ${size} ${variant} ${className}`}>
      {/* Icone du Logo */}
      <div 
        className="logo-icon-wrapper"
        style={{ width: currentSize.width, height: currentSize.height }}
      >
        <svg
          viewBox="0 0 100 100"
          className="logo-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cercle d'arrière-plan avec couleur d'accent */}
          <circle
            cx="50"
            cy="50"
            r="46"
            className="logo-bg-solid"
          />

          {/* Anneau intérieur solide */}
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="var(--primary-border)"
            strokeWidth="1.5"
          />

          {/* Symbole Stylisé Épuré */}
          <g className="logo-waves">
            {/* Onde extérieure solide */}
            <circle
              cx="50"
              cy="50"
              r="28"
              stroke="var(--primary)"
              strokeWidth="4"
              fill="var(--primary-subtle)"
            />

            {/* Note de musique principale solide */}
            <ellipse
              cx="42"
              cy="68"
              rx="13"
              ry="9"
              fill="var(--primary)"
              transform="rotate(-20, 42, 68)"
            />
            <rect
              x="51"
              y="24"
              width="5"
              height="44"
              fill="var(--primary)"
              rx="2.5"
            />
            <path
              d="M56 24 C56 14, 74 14, 74 25 C74 34, 56 32, 56 24"
              fill="var(--primary)"
            />

            {/* Onde sonore solide */}
            <path
              d="M24 50 C24 40, 28 35, 28 35"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M76 50 C76 40, 72 35, 72 35"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      </div>

      {/* Texte du Logo */}
      {variant !== 'icon' && (
        <div className="logo-text">
          <div className="logo-title-row">
            <span className="logo-title font-black tracking-tight">MusicFlow</span>
          </div>
          {showSubtitle && variant === 'full' && (
            <span className="logo-subtitle text-zinc-400">
              Streaming & Audio Hi-Fi
            </span>
          )}
        </div>
      )}
    </div>
  );
};
export default Logo;
