/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { CatSkin } from '../constants/skins';

interface CatHeadSVGProps {
  skin: CatSkin;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

export const CatHeadSVG: React.FC<CatHeadSVGProps> = ({
  skin,
  direction = 'right',
  className = '',
}) => {
  const rotationDeg = {
    up: 0,
    right: 90,
    down: 180,
    left: 270,
  }[direction];

  const { colors } = skin;
  const uid = skin.id; // Unique ID for SVG gradients to prevent clash

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center transition-transform duration-150 select-none ${className}`}
      style={{
        transform: `rotate(${rotationDeg}deg)`,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 80 92"
        className="w-full h-full max-w-full max-h-full filter drop-shadow-md"
      >
        <defs>
          {/* Head Base 3D Sphere/Cube Gradient */}
          <radialGradient id={`head3d-${uid}`} cx="35%" cy="30%" r="70%" fx="30%" fy="25%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="25%" stopColor={colors.headFill} />
            <stop offset="85%" stopColor={colors.headFill} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
          </radialGradient>

          {/* Top Specular Curved Highlight */}
          <linearGradient id={`specular-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
          </linearGradient>

          {/* Outer Ear 3D Bevel Gradient */}
          <linearGradient id={`earOuter-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="40%" stopColor={colors.earOuter} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
          </linearGradient>

          {/* Inner Ear Recessed Shadow */}
          <linearGradient id={`earInner-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors.earInner} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
          </linearGradient>

          {/* Eye 3D Sphere Gradient */}
          <radialGradient id={`eye3d-${uid}`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
            <stop offset="40%" stopColor={colors.eyes} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.8" />
          </radialGradient>

          {/* Nose 3D Glossy Gradient */}
          <radialGradient id={`nose3d-${uid}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor={colors.nose} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
          </radialGradient>

          {/* Soft Drop Shadow Filter for Internal Features */}
          <filter id={`shadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.3" />
          </filter>

          {/* ClipPath for Custom Image Head */}
          <clipPath id={`customPhotoClip-${uid}`}>
            <rect width="80" height="80" y="12" rx="22" />
          </clipPath>
        </defs>

        {/* 3D Ears Background / Outer */}
        <path
          fill={`url(#earOuter-${uid})`}
          d="M18.268 3c.77-1.333 2.694-1.333 3.464 0l9.526 16.5c.77 1.333-.192 3-1.732 3H10.474c-1.54 0-2.502-1.667-1.732-3L18.268 3ZM58.268 3c.77-1.333 2.694-1.333 3.464 0l9.526 16.5c.77 1.333-.192 3-1.732 3H50.474c-1.54 0-2.502-1.667-1.732-3L58.268 3Z"
          filter={`url(#shadow-${uid})`}
        />

        {/* Inner Ear Recessed Depth */}
        <path
          fill={`url(#earInner-${uid})`}
          d="M18.268 7c.38-.667 1.347-.667 1.732 0l6.062 10.5c.385.667-.096 1.5-.866 1.5H13.072c-.77 0-1.251-.833-.866-1.5L18.268 7ZM58.268 7c.38-.667 1.347-.667 1.732 0l6.062 10.5c.385.667-.096 1.5-.866 1.5H53.072c-.77 0-1.251-.833-.866-1.5L58.268 7Z"
        />

        {skin.customImageUrl ? (
          <>
            {/* Custom Photo Head fill */}
            <g clipPath={`url(#customPhotoClip-${uid})`}>
              <rect width="80" height="80" y="12" fill="#1A202C" rx="22" />
              <image
                href={skin.customImageUrl}
                x="0"
                y="12"
                width="80"
                height="80"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
            {/* Outline border for crisp head shape */}
            <rect width="80" height="80" y="12" rx="22" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.6" />
          </>
        ) : (
          <>
            {/* Main Head Base with 3D Shading */}
            <rect width="80" height="80" y="12" fill={colors.headFill} rx="22" />
            <rect width="80" height="80" y="12" fill={`url(#head3d-${uid})`} rx="22" />

            {/* Top 3D Specular Curve Reflection */}
            <path
              d="M10 24 C20 15, 60 15, 70 24 C60 17, 20 17, 10 24 Z"
              fill={`url(#specular-${uid})`}
            />

            {/* Custom Skin Markings & Patterns with 3D Blend */}
            {colors.patchType === 'tabby' && (
              <g filter={`url(#shadow-${uid})`}>
                {/* Tabby forehead stripes */}
                <path d="M36 12L40 22L44 12" stroke={colors.stripes} strokeWidth="3" strokeLinecap="round" />
                <path d="M28 14L32 20" stroke={colors.stripes} strokeWidth="2.5" strokeLinecap="round" />
                <path d="M52 14L48 20" stroke={colors.stripes} strokeWidth="2.5" strokeLinecap="round" />
                {/* Cheek stripes */}
                <path d="M12 40L20 44" stroke={colors.stripes} strokeWidth="2.5" strokeLinecap="round" />
                <path d="M12 48L22 50" stroke={colors.stripes} strokeWidth="2.5" strokeLinecap="round" />
                <path d="M68 40L60 44" stroke={colors.stripes} strokeWidth="2.5" strokeLinecap="round" />
                <path d="M68 48L58 50" stroke={colors.stripes} strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}

            {colors.patchType === 'tuxedo' && (
              <g filter={`url(#shadow-${uid})`}>
                <path d="M40 38 L25 80 L55 80 Z" fill="#FFFFFF" />
                <ellipse cx="40" cy="65" rx="18" ry="15" fill="#FFFFFF" />
              </g>
            )}

            {colors.patchType === 'calico' && (
              <g filter={`url(#shadow-${uid})`}>
                <path d="M12 25 Q 35 25 30 50 Q 12 50 12 25 Z" fill="#E87A18" />
                <path d="M68 40 Q 50 50 55 75 Q 68 80 68 40 Z" fill="#2D3748" />
              </g>
            )}

            {colors.patchType === 'siamese' && (
              <g filter={`url(#shadow-${uid})`}>
                <ellipse cx="40" cy="52" rx="22" ry="18" fill="#3C2A1E" />
              </g>
            )}

            {colors.patchType === 'cosmic' && (
              <g filter={`url(#shadow-${uid})`}>
                <path d="M22 36 L24 40 L28 42 L24 44 L22 48 L20 44 L16 42 L20 40 Z" fill="#FFFFFF" opacity="0.9" />
                <path d="M58 36 L60 40 L64 42 L60 44 L58 48 L56 44 L52 42 L56 40 Z" fill="#FFFFFF" opacity="0.9" />
              </g>
            )}

            {colors.patchType === 'tiger' && (
              <g filter={`url(#shadow-${uid})`}>
                <path d="M30 14 L35 26 L40 16 L45 26 L50 14" stroke={colors.stripes} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 36 L24 40" stroke={colors.stripes} strokeWidth="3.5" strokeLinecap="round" />
                <path d="M12 46 L26 48" stroke={colors.stripes} strokeWidth="3.5" strokeLinecap="round" />
                <path d="M68 36 L56 40" stroke={colors.stripes} strokeWidth="3.5" strokeLinecap="round" />
                <path d="M68 46 L54 48" stroke={colors.stripes} strokeWidth="3.5" strokeLinecap="round" />
              </g>
            )}

            {colors.patchType === 'nyan' && (
              <g>
                <circle cx="20" cy="52" r="7" fill="#FF85A1" opacity="0.8" />
                <circle cx="60" cy="52" r="7" fill="#FF85A1" opacity="0.8" />
                <circle cx="40" cy="22" r="2.5" fill="#FFF" />
                <circle cx="26" cy="26" r="2" fill="#FFE066" />
                <circle cx="54" cy="26" r="2" fill="#4DABF7" />
              </g>
            )}

            {/* 3D Rounded Muzzle/Snout Bulge */}
            <ellipse cx="40" cy="61" rx="16" ry="12" fill="#FFFFFF" opacity="0.18" />
            <ellipse cx="40" cy="60" rx="15" ry="11" fill="#FFFFFF" opacity="0.2" />

            {/* Glossy 3D Eyes */}
            <g filter={`url(#shadow-${uid})`}>
              <circle cx="25.5" cy="42.5" r="6.5" fill={`url(#eye3d-${uid})`} />
              <circle cx="54.5" cy="42.5" r="6.5" fill={`url(#eye3d-${uid})`} />
              {/* Main catchlight */}
              <circle cx="23.5" cy="40.0" r="2.2" fill="#FFFFFF" />
              <circle cx="52.5" cy="40.0" r="2.2" fill="#FFFFFF" />
              {/* Secondary tiny catchlight for deep eye depth */}
              <circle cx="27.0" cy="44.5" r="1.0" fill="#FFFFFF" opacity="0.8" />
              <circle cx="56.0" cy="44.5" r="1.0" fill="#FFFFFF" opacity="0.8" />
            </g>

            {/* Whiskers */}
            <path
              stroke={colors.whiskers}
              strokeWidth="2"
              strokeLinecap="round"
              d="M8 49 L20 48 M8 56 L20 54 M72 49 L60 48 M72 56 L60 54"
              opacity="0.85"
              filter={`url(#shadow-${uid})`}
            />

            {/* Mouth Curve with soft depth */}
            <path
              stroke={colors.patchType === 'siamese' ? '#FFFFFF' : '#000000'}
              strokeWidth="2.5"
              strokeLinecap="round"
              d="M23 66.143a8.357 8.357 0 1 0 16.714 0M39.714 66.143a8.357 8.357 0 0 0 16.715 0"
            />

            {/* Glossy 3D Nose */}
            <path
              fill={`url(#nose3d-${uid})`}
              filter={`url(#shadow-${uid})`}
              d="M40.544 64.197a1 1 0 0 1-1.659 0l-5.914-7.781a1 1 0 0 1 .829-1.559h11.83a1 1 0 0 1 .83 1.559l-5.916 7.781Z"
            />
            {/* Nose Specular Highlight */}
            <ellipse cx="40" cy="56.5" rx="2.5" ry="1.2" fill="#FFFFFF" opacity="0.8" />
          </>
        )}
      </svg>
    </div>
  );
};

export default CatHeadSVG;

