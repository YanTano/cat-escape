/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

interface FooterLeftContentProps {
  levelId: number;
  totalLevels: number;
  score: number;
  onReset: () => void;
  onHint?: () => void;
  onOpenSkins?: () => void;
  activeSkinEmoji?: string;
}

const FooterLeftContent: React.FC<FooterLeftContentProps> = ({ 
  levelId,
  totalLevels,
  score,
  onReset,
  onHint,
  onOpenSkins,
  activeSkinEmoji = '🐾'
}) => {
  return (
    <div className="flex items-center justify-center w-full max-w-lg px-2">
      {/* Outer glowing gradient capsule frame */}
      <div className="p-[1.5px] rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-[0_0_20px_rgba(56,189,248,0.3)] w-full">
        <div className="bg-[#090d16]/90 backdrop-blur-md rounded-full flex h-[52px] px-3 md:px-6 items-center justify-between gap-1.5 md:gap-3">
          
          {/* Level and Score text */}
          <div className="flex items-center gap-1 text-white text-xs md:text-base font-medium tracking-tight whitespace-nowrap">
            <span>Level</span>
            <span className="text-cyan-400 font-bold">{levelId}/{totalLevels}</span>
            <span className="hidden sm:inline text-white/40 mx-0.5">—</span>
            <span className="hidden sm:inline text-purple-400 font-bold">{score.toLocaleString()}</span>
            <span className="hidden sm:inline">pts</span>
          </div>

          <div className="flex items-center gap-1.5 md:gap-2">
            {/* Hint Button */}
            {onHint && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onHint();
                }}
                className="flex h-[36px] px-2.5 md:px-3.5 items-center justify-center bg-amber-950/40 hover:bg-amber-900/60 border border-amber-400/80 text-white rounded-full transition-all duration-200 gap-1 shadow-[0_0_10px_rgba(251,191,36,0.3)] hover:shadow-[0_0_16px_rgba(251,191,36,0.6)] active:scale-95"
                title="Highlight next logical move"
              >
                <svg className="w-3.5 h-3.5 stroke-amber-300 fill-amber-300/30" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                </svg>
                <span className="text-xs md:text-sm font-semibold tracking-wide text-amber-200">
                  Hint
                </span>
              </button>
            )}

            {/* Skins Button */}
            {onOpenSkins && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenSkins();
                }}
                className="flex h-[36px] px-2.5 md:px-3.5 items-center justify-center bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-400 text-white rounded-full transition-all duration-200 gap-1 shadow-[0_0_10px_rgba(56,189,248,0.4)] hover:shadow-[0_0_16px_rgba(56,189,248,0.7)]"
                title="Open Cat Wardrobe / Skins"
              >
                <span className="text-sm">{activeSkinEmoji}</span>
                <span className="text-xs md:text-sm font-semibold tracking-wide">
                  Skins
                </span>
              </button>
            )}

            {/* Reset Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onReset();
              }}
              className="flex h-[36px] px-2.5 md:px-3.5 items-center justify-center bg-purple-950/40 hover:bg-purple-900/60 border border-purple-400/80 text-white rounded-full transition-all duration-200 gap-1 shadow-[0_0_10px_rgba(168,85,247,0.4)] hover:shadow-[0_0_16px_rgba(168,85,247,0.7)]"
            >
              <svg className="w-3.5 h-3.5 stroke-white" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
              <span className="text-xs md:text-sm font-semibold tracking-wide">
                Reset
              </span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FooterLeftContent;
