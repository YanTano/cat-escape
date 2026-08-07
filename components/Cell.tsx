/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useMemo } from 'react';
import { CellType } from '../types';
import { GAME_CONSTANTS } from '../constants';
import { getPath } from '../utils/path';
import { CatSkin } from '../constants/skins';
import CatHeadSVG from './CatHeadSVG';

interface CellProps {
  type: CellType;
  isInPath: boolean;
  isHead: boolean;
  isTail: boolean;
  isCollected: boolean;
  pathIndex: number;
  currentPathLength: number; 
  connections: { up: boolean; down: boolean; left: boolean; right: boolean };
  headDirection: 'up' | 'down' | 'left' | 'right';
  levelStartTime: number;
  expiryMs: number;
  onMouseDown: () => void;
  onMouseEnter: () => void;
  x: number;
  y: number;
  gridWidth: number;
  gridHeight: number;
  skin?: CatSkin;
  isHinted?: boolean;
  hintType?: 'move' | 'backtrack';
}

// Debossed Paw Print SVG for empty tiles
const DebossedPawIcon: React.FC<{ className?: string; isLightTile?: boolean }> = ({ className = "w-1/2 h-1/2", isLightTile = false }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} ${isLightTile ? 'opacity-40' : 'opacity-70'}`}>
    <filter id={isLightTile ? "pawDebossLight" : "pawDebossDark"} x="-20%" y="-20%" width="140%" height="140%">
      <feOffset dx="0" dy="2" />
      <feGaussianBlur stdDeviation="1" result="offset-blur" />
      <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
      <feFlood floodColor="#000000" floodOpacity={isLightTile ? "0.85" : "0.5"} result="color" />
      <feComposite operator="in" in="color" in2="inverse" result="shadow" />
    </filter>
    <g filter={`url(#${isLightTile ? "pawDebossLight" : "pawDebossDark"})`}>
      {/* Main Pad */}
      <path d="M50 48C38 48 28 58 28 72C28 82 38 88 50 88C62 88 72 82 72 72C72 58 62 48 50 48Z" fill={isLightTile ? "#2d3545" : "#1e2638"} />
      {/* Toe Pads */}
      <ellipse cx="28" cy="38" rx="8" ry="11" fill={isLightTile ? "#2d3545" : "#1e2638"} transform="rotate(-20 28 38)" />
      <ellipse cx="42" cy="28" rx="8" ry="11" fill={isLightTile ? "#2d3545" : "#1e2638"} transform="rotate(-6 42 28)" />
      <ellipse cx="58" cy="28" rx="8" ry="11" fill={isLightTile ? "#2d3545" : "#1e2638"} transform="rotate(6 58 28)" />
      <ellipse cx="72" cy="38" rx="8" ry="11" fill={isLightTile ? "#2d3545" : "#1e2638"} transform="rotate(20 72 38)" />
    </g>
    {/* Highlight rims / Light outlines */}
    {isLightTile ? (
      <path d="M50 49C39 49 29 59 29 72" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
    ) : (
      <>
        {/* Subtle cyan light outline on dark tile paw */}
        <path d="M50 48C38 48 28 58 28 72C28 82 38 88 50 88C62 88 72 82 72 72C72 58 62 48 50 48Z" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.45" fill="none" />
        <ellipse cx="28" cy="38" rx="8" ry="11" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.45" fill="none" transform="rotate(-20 28 38)" />
        <ellipse cx="42" cy="28" rx="8" ry="11" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.45" fill="none" transform="rotate(-6 42 28)" />
        <ellipse cx="58" cy="28" rx="8" ry="11" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.45" fill="none" transform="rotate(6 58 28)" />
        <ellipse cx="72" cy="38" rx="8" ry="11" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.45" fill="none" transform="rotate(20 72 38)" />
      </>
    )}
  </svg>
);

// Realistic curved body tube component (no circular joint balls)
const PathTube: React.FC<{
  connections: { up?: boolean; down?: boolean; left?: boolean; right?: boolean };
  isHead?: boolean;
  isTail?: boolean;
  skin?: CatSkin;
}> = ({ connections, skin }) => {
  const { up, down, left, right } = connections;
  const color = skin ? skin.colors.bodyConnector : '#38BDF8';

  const getPathD = () => {
    // Corners / Bends
    if (up && right && !down && !left) return "M 50 0 Q 50 50 100 50";
    if (up && left && !down && !right) return "M 50 0 Q 50 50 0 50";
    if (down && right && !up && !left) return "M 50 100 Q 50 50 100 50";
    if (down && left && !up && !right) return "M 50 100 Q 50 50 0 50";

    // Straights
    if (up && down && !left && !right) return "M 50 0 L 50 100";
    if (left && right && !up && !down) return "M 0 50 L 100 50";

    // End segments (Head / Tail or single direction)
    const segs: string[] = [];
    if (up) segs.push("M 50 0 L 50 50");
    if (down) segs.push("M 50 100 L 50 50");
    if (left) segs.push("M 0 50 L 50 50");
    if (right) segs.push("M 100 50 L 50 50");

    if (segs.length > 0) return segs.join(" ");

    return "";
  };

  const pathD = getPathD();
  if (!pathD) return null;

  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
    >
      <defs>
        <filter id="tubeGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Cyan Glow */}
      <path
        d={pathD}
        stroke="#0284c7"
        strokeWidth="48"
        strokeLinecap="butt"
        strokeLinejoin="round"
        className="opacity-80"
        filter="url(#tubeGlow)"
      />

      {/* Main Tube Body */}
      <path
        d={pathD}
        stroke={color}
        strokeWidth="40"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />

      {/* Core Highlight */}
      <path
        d={pathD}
        stroke="#FFFFFF"
        strokeWidth="22"
        strokeLinecap="butt"
        strokeLinejoin="round"
        strokeOpacity="0.9"
      />
    </svg>
  );
};

// Finish Flag SVG (Checkered flag on silver pole)
const FinishFlagIcon: React.FC = () => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3/4 h-3/4 filter drop-shadow-[0_2px_8px_rgba(56,189,248,0.6)]">
    {/* Silver Flagpole */}
    <rect x="14" y="10" width="4" height="46" rx="2" fill="url(#poleGradient)" />
    <circle cx="16" cy="10" r="3.5" fill="#E2E8F0" />

    {/* Checkered Flag Wave */}
    <g transform="translate(18, 12)">
      <path d="M0 0 C 10 -3, 20 3, 32 0 L 32 24 C 20 27, 10 21, 0 24 Z" fill="#1E293B" />
      {/* White Squares */}
      <path d="M0 0 L 8 -1 L 8 6 L 0 7 Z" fill="#FFFFFF" />
      <path d="M16 -1 L 24 0 L 24 7 L 16 6 Z" fill="#FFFFFF" />
      <path d="M8 6 L 16 6 L 16 13 L 8 13 Z" fill="#FFFFFF" />
      <path d="M24 7 L 32 6 L 32 13 L 24 13 Z" fill="#FFFFFF" />
      <path d="M0 13 L 8 13 L 8 19 L 0 19 Z" fill="#FFFFFF" />
      <path d="M16 13 L 24 13 L 24 19 L 16 19 Z" fill="#FFFFFF" />
      <path d="M8 19 L 16 18 L 16 25 L 8 25 Z" fill="#FFFFFF" />
      <path d="M24 19 L 32 18 L 32 24 L 24 25 Z" fill="#FFFFFF" />
    </g>

    <defs>
      <linearGradient id="poleGradient" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#CBD5E1" />
        <stop offset="50%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
    </defs>
  </svg>
);

const Cell: React.FC<CellProps> = ({ 
  type, 
  isInPath, 
  isHead, 
  isTail, 
  isCollected, 
  connections, 
  headDirection, 
  levelStartTime, 
  expiryMs, 
  onMouseDown, 
  onMouseEnter,
  skin,
  isHinted,
  hintType
}) => {
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    if (isCollected || (type !== CellType.TREAT && type !== CellType.YARN) || levelStartTime === 0) {
      setIsWarning(false);
      return;
    }

    const updateWarning = () => {
      const elapsed = Date.now() - levelStartTime;
      const remaining = expiryMs - elapsed;
      setIsWarning(remaining <= 1000 && remaining > 0);
    };

    const interval = setInterval(updateWarning, 100);
    updateWarning();
    return () => clearInterval(interval);
  }, [isCollected, type, levelStartTime, expiryMs]);

  const isUnpassable = [CellType.COUCH, CellType.PLANT, CellType.BOX, CellType.WATER].includes(type);

  const renderEmoji = () => {
    if (isCollected) return null;
    
    const spriteSize = "w-[24px] h-[24px] md:w-[48px] md:h-[48px]";
    const commonClass = `select-none z-10 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transform hover:scale-110 transition-transform flex items-center justify-center ${spriteSize} ${isWarning ? 'animate-oscillate' : ''}`;

    switch (type) {
      case CellType.TREAT: 
        return (
          <div className={commonClass}>
            <svg viewBox="0 0 23 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M11.8623 0.108398C15.7329 -0.481852 19.1458 1.34013 21.917 5.43652C22.1467 5.77604 22.1459 6.22185 21.915 6.56055C19.3421 10.3338 15.9755 11.8521 12.4697 11.6094C9.32253 11.3914 6.19608 9.76379 3.52832 7.37793C2.97211 7.93175 2.40613 8.52691 1.83496 9.16699C1.46725 9.57904 0.834921 9.61477 0.422852 9.24707C0.0110552 8.87932 -0.0248442 8.24694 0.342773 7.83496C0.907423 7.20219 1.47308 6.60393 2.03711 6.04004L0.282227 4.47363C-0.0684162 4.16048 -0.0961548 3.62397 0.219727 3.27637C0.535622 2.92898 1.07609 2.90099 1.42676 3.21387L3.27148 4.86133C6.18376 2.20881 9.06509 0.535058 11.8623 0.108398Z" fill="#60A5FA"/>
            </svg>
          </div>
        );
      case CellType.YARN: 
        return (
          <div className={commonClass}>
            <svg viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M4.7809 3.73973L7.16072 0.658702C7.33071 0.432052 7.53257 0.265605 7.7663 0.159363C8.00004 0.0531211 8.24439 0 8.49938 0C8.75436 0 8.99871 0.0531211 9.23245 0.159363C9.46618 0.265605 9.66804 0.432052 9.83803 0.658702L12.2179 3.73973L15.8301 4.95089C16.1984 5.06421 16.4888 5.27315 16.7013 5.57772C16.9138 5.88228 17.02 6.21871 17.02 6.58702C17.02 6.757 16.9952 6.92699 16.9456 7.09698C16.8961 7.26697 16.8146 7.42987 16.7013 7.58569L14.3639 10.9004L14.4489 14.3852C14.4631 14.881 14.3002 15.2989 13.9602 15.6389C13.6203 15.9788 13.2236 16.1488 12.7703 16.1488C12.742 16.1488 12.5862 16.1276 12.3028 16.0851L8.49938 15.0226L4.69591 16.0851C4.62508 16.1134 4.54717 16.1311 4.46217 16.1382C4.37718 16.1453 4.29927 16.1488 4.22844 16.1488C3.77514 16.1488 3.3785 15.9788 3.03853 15.6389C2.69855 15.2989 2.53565 14.881 2.54981 14.3852L2.63481 10.8792L0.318727 7.58569C0.205402 7.42987 0.123949 7.26697 0.0743695 7.09698C0.0247898 6.92699 0 6.757 0 6.58702C0 6.23288 0.102701 5.90352 0.308102 5.59896C0.513504 5.2944 0.800358 5.07838 1.16866 4.95089L4.7809 3.73973Z" fill="#C084FC"/>
            </svg>
          </div>
        );
      case CellType.SAUCER: 
        return (
          <div className="z-20 w-full h-full flex items-center justify-center">
            <FinishFlagIcon />
          </div>
        );
      default: 
        return !isInPath ? <DebossedPawIcon isLightTile={!isUnpassable} /> : null;
    }
  };

  const isFinishTile = type === CellType.SAUCER;

  // Connector color defaults to electric neon cyan/blue matching design.png
  const connectorColor = skin ? skin.colors.bodyConnector : '#38BDF8';
  const tailColor = skin ? skin.colors.tailFill : '#38BDF8';

  const getTileClasses = () => {
    if (isFinishTile) {
      return 'bg-gradient-to-b from-[#1b3a60] via-[#0f2542] to-[#0a182e] border-2 border-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.8),inset_0_1px_2px_rgba(255,255,255,0.4)] ring-2 ring-cyan-400/50';
    }
    if (isInPath) {
      return 'bg-gradient-to-b from-[#1e3859] via-[#12253d] to-[#0b192c] border border-cyan-400/80 shadow-[0_0_14px_rgba(56,189,248,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)]';
    }
    if (isUnpassable) {
      // Dark, recessed, unpassable blocker tile
      return 'bg-gradient-to-b from-[#181c26] via-[#10131b] to-[#080a0f] border border-black/90 shadow-[inset_0_2px_5px_rgba(0,0,0,0.9)] opacity-90';
    }
    // Passable tiles: Light metallic silver / steel gradient (as seen in design.png)
    return 'bg-gradient-to-b from-[#c6d0df] via-[#9da9bc] to-[#727f94] border-t border-t-white/90 border-x border-x-white/40 border-b border-b-slate-700/90 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_5px_12px_rgba(0,0,0,0.5)] hover:from-[#d2dcfa] hover:to-[#8391a8]';
  };

  return (
    <div
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      className={`relative w-full h-full flex items-center justify-center rounded-2xl cursor-pointer overflow-hidden transition-all duration-150 ${getTileClasses()}`}
    >
      {renderEmoji()}

      {/* Path Tube Connections */}
      {isInPath && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <PathTube connections={connections} isHead={isHead} isTail={isTail} skin={skin} />

          {/* Glowing Cat Head */}
          {isHead && (
            <div className="absolute w-[86%] h-[86%] z-40 flex items-center justify-center pointer-events-none filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
              {skin ? (
                <CatHeadSVG skin={skin} direction={headDirection} />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ transform: `rotate(${{ up: 0, right: 90, down: 180, left: 270 }[headDirection]}deg)` }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 80 92" className="w-full h-full">
                    <rect width="80" height="80" y="12" fill="#fff" rx="20"/>
                    <path stroke="#000" strokeLinecap="round" d="M32 42.5a6.5 6.5 0 1 0-13 0M60 42.5a6.5 6.5 0 1 0-13 0"/>
                    <path fill="#fff" d="M18.268 3c.77-1.333 2.694-1.333 3.464 0l9.526 16.5c.77 1.333-.192 3-1.732 3H10.474c-1.54 0-2.502-1.667-1.732-3L18.268 3ZM58.268 3c.77-1.333 2.694-1.333 3.464 0l9.526 16.5c.77 1.333-.192 3-1.732 3H50.474c-1.54 0-2.502-1.667-1.732-3L58.268 3Z"/>
                    <path stroke="#000" strokeLinecap="round" d="M23 66.143a8.357 8.357 0 1 0 16.714 0M39.714 66.143a8.357 8.357 0 0 0 16.715 0"/>
                    <path fill="#000" d="M40.544 66.197a1 1 0 0 1-1.659 0l-5.914-8.781a1 1 0 0 1 .829-1.559h11.83a1 1 0 0 1 .83 1.559l-5.916 8.781Z"/>
                  </svg>
                </div>
              )}
            </div>
          )}

          {/* Glowing Spherical Tail Orb */}
          {isTail && (
            <div
              className="absolute w-[58%] h-[58%] z-30 rounded-full shadow-[0_0_20px_#38bdf8,0_0_35px_#0284c7]"
              style={{
                background: `radial-gradient(circle at 35% 35%, #ffffff 0%, #7dd3fc 40%, ${tailColor} 75%, #0284c7 100%)`,
              }}
            />
          )}
        </div>
      )}

      {/* Hint Overlay */}
      {isHinted && (
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center p-0.5">
          {hintType === 'backtrack' ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-2xl border-2 border-amber-400 bg-amber-500/30 animate-pulse shadow-[0_0_20px_rgba(251,191,36,0.9)] ring-2 ring-amber-300" />
              <div className="z-10 bg-amber-400 text-slate-950 font-black text-[10px] md:text-xs px-2 py-0.5 rounded-full shadow-xl flex items-center gap-1 animate-bounce">
                <span>↩</span>
                <span>Undo</span>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-2xl border-2 border-emerald-400 bg-emerald-400/40 animate-pulse shadow-[0_0_25px_rgba(52,211,153,0.95)] ring-2 ring-emerald-300" />
              <div className="z-10 bg-emerald-400 text-slate-950 font-black text-[10px] md:text-xs px-2 py-0.5 rounded-full shadow-xl flex items-center gap-1 animate-bounce">
                <span>✨</span>
                <span>HERE</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Cell;