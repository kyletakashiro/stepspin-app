import React, { useState } from 'react';
import { Crown, Flame, Ghost, PawPrint, Sparkles, Star } from 'lucide-react';
import { TIER_DISPLAY } from '../data/cards';
import { GameCard } from '../types/game';

interface CardArtworkProps {
  card: GameCard;
  locked?: boolean;
  compact?: boolean;
}

const ANIMAL_SILHOUETTES = [
  // Cat ears & face
  (accent: string) => (
    <g>
      <polygon points="34,42 44,20 56,36" fill={accent} opacity="0.88" />
      <polygon points="86,42 76,20 64,36" fill={accent} opacity="0.88" />
      <circle cx="60" cy="60" r="28" fill="#fff7ed" stroke={accent} strokeWidth="3.5" />
      <circle cx="49" cy="56" r="4" fill="#1e293b" />
      <circle cx="71" cy="56" r="4" fill="#1e293b" />
      <polygon points="57,63 63,63 60,67" fill="#fb7185" />
      <path d="M52 70 Q60 76 68 70" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  // Shiba / Doge sporty
  (accent: string) => (
    <g>
      <polygon points="30,44 38,18 54,34" fill="#f59e0b" />
      <polygon points="90,44 82,18 66,34" fill="#f59e0b" />
      <circle cx="60" cy="60" r="29" fill="#fef3c7" stroke={accent} strokeWidth="3.5" />
      <ellipse cx="60" cy="67" rx="16" ry="12" fill="#ffffff" />
      <rect x="39" y="50" width="18" height="9" rx="3" fill="#0f172a" />
      <rect x="63" y="50" width="18" height="9" rx="3" fill="#0f172a" />
      <line x1="57" y1="54" x2="63" y2="54" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="60" cy="64" r="4" fill="#0f172a" />
    </g>
  ),
  // Winged Mythic Guardian
  (accent: string) => (
    <g>
      <path d="M20 56 Q34 26 54 44 L44 68 Z" fill={accent} opacity="0.75" />
      <path d="M100 56 Q86 26 66 44 L76 68 Z" fill={accent} opacity="0.75" />
      <circle cx="60" cy="58" r="22" fill="#fffbeb" stroke={accent} strokeWidth="3.5" />
      <polygon points="54,58 66,58 60,72" fill="#f59e0b" />
      <circle cx="51" cy="52" r="3.5" fill="#0f172a" />
      <circle cx="69" cy="52" r="3.5" fill="#0f172a" />
      <path d="M48 32 L60 20 L72 32" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  // Cosmic Dragon / Fantasy Beast
  (accent: string) => (
    <g>
      <path d="M24 38 L46 28 L42 54 Z" fill={accent} opacity="0.85" />
      <path d="M96 38 L74 28 L78 54 Z" fill={accent} opacity="0.85" />
      <circle cx="60" cy="60" r="25" fill="#eef2ff" stroke={accent} strokeWidth="3.5" />
      <path d="M46 54 L55 58 L46 61 Z" fill={accent} />
      <path d="M74 54 L65 58 L74 61 Z" fill={accent} />
      <polygon points="60,26 65,38 55,38" fill="#fbbf24" />
      <path d="M49 71 Q60 66 71 71" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
];

export const CardArtwork: React.FC<CardArtworkProps> = ({ card, locked = false, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const tierStyle = TIER_DISPLAY[card.tier];
  const silhouetteIndex = (card.dexNumber - 1) % ANIMAL_SILHOUETTES.length;

  const CategoryIcon =
    card.category === 'Hewan Lucu'
      ? PawPrint
      : card.category === 'Meme'
        ? Ghost
        : card.category === 'Mitologi'
          ? Flame
          : Crown;

  if (locked) {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex flex-col items-center justify-center p-2 text-center">
        <span className="font-mono-num text-[11px] font-bold text-slate-400 dark:text-slate-600">
          #{String(card.dexNumber).padStart(2, '0')}
        </span>
        <div className="my-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-400 dark:text-slate-600">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 line-clamp-1">
          Belum Terbuka
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl border-2 ${tierStyle.borderClass} flex flex-col justify-between shadow-sm`}
      style={{
        background: `linear-gradient(155deg, ${card.bgFrom} 0%, ${card.bgTo} 100%)`,
      }}
    >
      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between px-2.5 pt-2 text-[10px] font-semibold">
        <span className="font-mono-num text-slate-700/80 dark:text-slate-800 bg-white/75 px-1.5 py-0.5 rounded">
          #{String(card.dexNumber).padStart(2, '0')}
        </span>
        <span className={`px-1.5 py-0.5 rounded ${tierStyle.badgeBg} ${tierStyle.badgeText} truncate max-w-[68%]`}>
          {card.tier}
        </span>
      </div>

      {/* Illustration */}
      <div className="relative flex-1 flex items-center justify-center px-2 py-1 overflow-hidden">
        {card.customImage && !imgFailed ? (
          <img
            src={card.customImage}
            alt={card.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full rounded-lg object-cover shadow-inner"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center rounded-lg bg-white/55 dark:bg-slate-900/25 backdrop-blur-xs">
            <svg viewBox="0 0 120 110" className="h-full w-full max-h-28 drop-shadow-sm" aria-hidden="true">
              <circle cx="60" cy="56" r="42" fill={card.accentHex} fillOpacity="0.12" />
              {ANIMAL_SILHOUETTES[silhouetteIndex](card.accentHex)}
            </svg>
            {(card.tier === 'UltraRare' ||
              card.tier === 'SuperRare' ||
              card.tier === 'UltraSuperRare' ||
              card.tier === 'Ekslusif') && (
              <Star
                className="absolute top-1.5 right-1.5 h-3.5 w-3.5 text-amber-500 fill-amber-400"
                aria-hidden="true"
              />
            )}
          </div>
        )}
      </div>

      {/* Card Title Footer */}
      <div
        className={`relative z-10 px-2.5 pb-2 pt-1.5 ${
          card.tier === 'Ekslusif'
            ? 'bg-slate-950/85 text-amber-100'
            : 'bg-white/90 text-slate-900'
        }`}
      >
        <p className={`font-display font-bold leading-tight truncate ${compact ? 'text-[11px]' : 'text-xs'}`}>
          {card.name}
        </p>
        <div className="mt-0.5 flex items-center gap-1 text-[10px] opacity-75 truncate">
          <CategoryIcon className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{card.category}</span>
        </div>
      </div>
    </div>
  );
};
