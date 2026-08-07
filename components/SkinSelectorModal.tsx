/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { CAT_SKINS, CatSkin, isSkinUnlocked, getSkinById } from '../constants/skins';
import CatHeadSVG from './CatHeadSVG';

interface SkinSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSkinId: string;
  onSelectSkin: (skinId: string) => void;
  currentLevel: number;
  totalScore: number;
  totalTreats: number;
  customPhotoUrl?: string;
  onUploadCustomPhoto: (dataUrl: string) => void;
  onClearCustomPhoto: () => void;
}

export const SkinSelectorModal: React.FC<SkinSelectorModalProps> = ({
  isOpen,
  onClose,
  activeSkinId,
  onSelectSkin,
  currentLevel,
  totalScore,
  totalTreats,
  customPhotoUrl,
  onUploadCustomPhoto,
  onClearCustomPhoto,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 300;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_SIZE) {
              height = Math.round((height * MAX_SIZE) / width);
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width = Math.round((width * MAX_SIZE) / height);
              height = MAX_SIZE;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
            onUploadCustomPhoto(compressedDataUrl);
          } else {
            onUploadCustomPhoto(result);
          }
        };
        img.src = result;
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="relative w-full max-w-3xl max-h-[88vh] bg-[#121316] text-white rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐱</span>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Cat Wardrobe <span className="text-xs bg-white/10 text-white/80 px-2 py-0.5 rounded-full font-normal">Skins</span>
              </h2>
              <p className="text-xs text-white/60">Customize how your stretchy cat looks or upload your own picture!</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Stats banner */}
        <div className="px-6 py-2.5 bg-white/5 border-b border-white/5 flex flex-wrap items-center justify-between text-xs text-white/70 gap-2">
          <span>Level Progress: <strong className="text-white">Level {currentLevel}</strong></span>
          <span>High Score: <strong className="text-white">{totalScore.toLocaleString()} pts</strong></span>
          <span>Fish Collected: <strong className="text-white">{totalTreats} 🐟</strong></span>
        </div>

        {/* Skins Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAT_SKINS.map((baseSkin: CatSkin) => {
            const skin = getSkinById(baseSkin.id, customPhotoUrl);
            const isUnlocked = isSkinUnlocked(skin, currentLevel, totalScore, totalTreats);
            const isSelected = skin.id === activeSkinId;
            const isCustomSkin = skin.id === 'custom_photo';

            return (
              <div
                key={skin.id}
                onClick={() => {
                  if (isCustomSkin && !customPhotoUrl) {
                    fileInputRef.current?.click();
                    return;
                  }
                  if (isUnlocked) {
                    onSelectSkin(skin.id);
                  }
                }}
                className={`relative rounded-xl p-4 flex flex-col justify-between border transition-all duration-200 ${
                  isSelected
                    ? 'bg-white/15 border-white shadow-lg ring-2 ring-white/50 scale-[1.02]'
                    : isUnlocked
                    ? 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10 cursor-pointer'
                    : 'bg-black/40 border-white/5 opacity-65 cursor-not-allowed'
                }`}
              >
                {/* Selected Badge */}
                {isSelected && (
                  <div className="absolute top-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Equipped
                  </div>
                )}

                {/* Locked Badge */}
                {!isUnlocked && (
                  <div className="absolute top-3 right-3 bg-red-500/20 text-red-300 border border-red-500/30 text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span>🔒</span> {skin.unlockCondition.text}
                  </div>
                )}

                {/* Cat Avatar Preview Box */}
                <div className="flex flex-col items-center justify-center py-3 my-1 rounded-lg bg-black/30 relative overflow-hidden">
                  <div className="w-14 h-16 flex items-center justify-center relative z-10">
                    <CatHeadSVG skin={skin} direction="up" />
                  </div>

                  {/* Stretchy body preview bar below head */}
                  <div className="mt-2 w-3/4 h-3.5 rounded-full p-0.5 border border-white/20 flex items-center shadow-inner" style={{ background: skin.colors.bodyBg }}>
                    <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm ml-auto" style={{ backgroundColor: skin.colors.tailFill }} />
                  </div>
                </div>

                {/* Info */}
                <div className="mt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{skin.emoji}</span>
                    <h3 className="font-bold text-white text-sm">{skin.name}</h3>
                  </div>
                  <p className="text-[11px] text-white/50 font-medium">{skin.subtitle}</p>
                  <p className="text-[11px] text-white/70 mt-1 line-clamp-2 leading-snug">
                    {skin.description}
                  </p>
                </div>

                {/* Action button */}
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-1.5">
                  {isCustomSkin ? (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                        className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-lg text-center transition-colors shadow flex items-center justify-center gap-1"
                      >
                        <span>📷</span> {customPhotoUrl ? 'Change Photo' : 'Upload Photo'}
                      </button>

                      {customPhotoUrl && !isSelected && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectSkin(skin.id);
                          }}
                          className="w-full py-1.5 bg-white text-black hover:bg-white/90 text-xs font-bold rounded-lg text-center transition-colors"
                        >
                          Equip Photo
                        </button>
                      )}

                      {customPhotoUrl && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onClearCustomPhoto();
                          }}
                          className="w-full py-1 text-white/50 hover:text-red-400 text-[11px] font-medium text-center transition-colors"
                        >
                          Remove Photo
                        </button>
                      )}
                    </>
                  ) : isSelected ? (
                    <button disabled className="w-full py-1.5 bg-white/20 text-white text-xs font-semibold rounded-lg text-center cursor-default">
                      Active Skin
                    </button>
                  ) : isUnlocked ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSkin(skin.id);
                      }}
                      className="w-full py-1.5 bg-white text-black hover:bg-white/90 text-xs font-bold rounded-lg text-center transition-colors shadow"
                    >
                      Equip
                    </button>
                  ) : (
                    <div className="w-full py-1.5 bg-white/5 text-white/40 text-[11px] font-medium rounded-lg text-center">
                      Locked ({skin.unlockCondition.text})
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-black/60 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
          <span>Earn points & beat levels to unlock all cat skins or upload your own picture!</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-medium text-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkinSelectorModal;
