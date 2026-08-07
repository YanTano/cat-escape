/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface CatSkin {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  emoji: string;
  customImageUrl?: string;
  unlockCondition: {
    type: 'free' | 'level' | 'score' | 'treats';
    value: number;
    text: string;
  };
  colors: {
    // Head & Body base
    headFill: string;
    earOuter: string;
    earInner: string;
    eyes: string;
    nose: string;
    whiskers: string;
    stripes?: string; // Optional stripes/patches color
    patchType?: 'tabby' | 'tuxedo' | 'calico' | 'siamese' | 'cosmic' | 'tiger' | 'nyan' | 'none';
    
    // Stretchy body path colors
    bodyBg: string; // CSS background for path segment
    bodyConnector: string; // Color for line connectors
    tailFill: string; // Tail circle color
    tailAccent?: string;
  };
}

export const CAT_SKINS: CatSkin[] = [
  {
    id: 'snowball',
    name: 'Snowball',
    subtitle: 'Classic White Kitty',
    description: 'The original stretchy white kitty. Pure, fluffy, and full of elasticity!',
    emoji: '🤍',
    unlockCondition: {
      type: 'free',
      value: 0,
      text: 'Unlocked',
    },
    colors: {
      headFill: '#FFFFFF',
      earOuter: '#FFFFFF',
      earInner: '#FFB6C1',
      eyes: '#000000',
      nose: '#FF69B4',
      whiskers: '#222222',
      patchType: 'none',
      bodyBg: 'linear-gradient(135deg, #FFFFFF 0%, #E2E8F0 100%)',
      bodyConnector: '#FFFFFF',
      tailFill: '#FFFFFF',
    },
  },
  {
    id: 'custom_photo',
    name: 'Custom Kitty',
    subtitle: 'Your Own Photo!',
    description: 'Upload a picture of your cat, pet, or yourself to play as your very own stretchy hero!',
    emoji: '📸',
    unlockCondition: {
      type: 'free',
      value: 0,
      text: 'Unlocked',
    },
    colors: {
      headFill: '#38A169',
      earOuter: '#2F855A',
      earInner: '#C6F6D5',
      eyes: '#FFFFFF',
      nose: '#FFB6C1',
      whiskers: '#FFFFFF',
      patchType: 'none',
      bodyBg: 'linear-gradient(135deg, #48BB78 0%, #2F855A 100%)',
      bodyConnector: '#9AE6B4',
      tailFill: '#2F855A',
    },
  },
  {
    id: 'cheeto',
    name: 'Cheeto',
    subtitle: 'Orange Tabby',
    description: 'A energetic ginger tabby with dark orange stripes and a fiery passion for fish treats.',
    emoji: '🧡',
    unlockCondition: {
      type: 'level',
      value: 2,
      text: 'Reach Level 2',
    },
    colors: {
      headFill: '#FF9E44',
      earOuter: '#E87A18',
      earInner: '#FFC299',
      eyes: '#2D3748',
      nose: '#E53E3E',
      whiskers: '#4A5568',
      stripes: '#C05621',
      patchType: 'tabby',
      bodyBg: 'linear-gradient(135deg, #FF9E44 0%, #DD6B20 100%)',
      bodyConnector: '#FF9E44',
      tailFill: '#DD6B20',
      tailAccent: '#C05621',
    },
  },
  {
    id: 'oreo',
    name: 'Oreo',
    subtitle: 'Tuxedo Cat',
    description: 'Always dressed to impress in a sharp black suit with a snow-white bib and paws.',
    emoji: '🖤',
    unlockCondition: {
      type: 'score',
      value: 200,
      text: 'Reach 200 Points',
    },
    colors: {
      headFill: '#1A202C',
      earOuter: '#1A202C',
      earInner: '#E2E8F0',
      eyes: '#ECC94B',
      nose: '#FFB6C1',
      whiskers: '#CBD5E0',
      stripes: '#FFFFFF',
      patchType: 'tuxedo',
      bodyBg: 'linear-gradient(135deg, #2D3748 0%, #1A202C 100%)',
      bodyConnector: '#CBD5E0',
      tailFill: '#1A202C',
      tailAccent: '#FFFFFF',
    },
  },
  {
    id: 'cookie',
    name: 'Cookie',
    subtitle: 'Lucky Calico',
    description: 'A cheerful mosaic of orange, charcoal, and cream patches. Supposedly brings good fortune!',
    emoji: '🎨',
    unlockCondition: {
      type: 'level',
      value: 4,
      text: 'Reach Level 4',
    },
    colors: {
      headFill: '#FFF5F0',
      earOuter: '#DD6B20',
      earInner: '#FEB2B2',
      eyes: '#38A169',
      nose: '#ED64A6',
      whiskers: '#2D3748',
      stripes: '#2D3748',
      patchType: 'calico',
      bodyBg: 'linear-gradient(135deg, #FBD38D 0%, #ED8936 50%, #4A5568 100%)',
      bodyConnector: '#FBD38D',
      tailFill: '#DD6B20',
    },
  },
  {
    id: 'mochi',
    name: 'Mochi',
    subtitle: 'Siamese Royalty',
    description: 'Silky cream fur paired with rich chocolate points and piercing sapphire blue eyes.',
    emoji: '💙',
    unlockCondition: {
      type: 'treats',
      value: 3,
      text: 'Collect 3 Fish Treats',
    },
    colors: {
      headFill: '#FAF0E6',
      earOuter: '#4A3728',
      earInner: '#D2B48C',
      eyes: '#3182CE',
      nose: '#4A3728',
      whiskers: '#4A3728',
      stripes: '#3C2A1E',
      patchType: 'siamese',
      bodyBg: 'linear-gradient(135deg, #FFF8DC 0%, #DEB887 100%)',
      bodyConnector: '#F5DEB3',
      tailFill: '#3C2A1E',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight',
    subtitle: 'Shadow Cat',
    description: 'Slinks through the dark unnoticed, with luminous golden eyes that shine like full moons.',
    emoji: '🌙',
    unlockCondition: {
      type: 'score',
      value: 600,
      text: 'Reach 600 Points',
    },
    colors: {
      headFill: '#0D1117',
      earOuter: '#161B22',
      earInner: '#30363D',
      eyes: '#F6E05E',
      nose: '#21262D',
      whiskers: '#8B949E',
      patchType: 'none',
      bodyBg: 'linear-gradient(135deg, #161B22 0%, #090C10 100%)',
      bodyConnector: '#F6E05E',
      tailFill: '#0D1117',
    },
  },
  {
    id: 'nebula',
    name: 'Nebula',
    subtitle: 'Cosmic Starlight',
    description: 'Forged from stardust and galactic dreams. Glows with vibrant pastel neon pink & violet hues.',
    emoji: '✨',
    unlockCondition: {
      type: 'level',
      value: 7,
      text: 'Reach Level 7',
    },
    colors: {
      headFill: '#ED64A6',
      earOuter: '#B794F4',
      earInner: '#FBB6CE',
      eyes: '#63B3ED',
      nose: '#FFFFFF',
      whiskers: '#E9D8FD',
      stripes: '#9F7AEA',
      patchType: 'cosmic',
      bodyBg: 'linear-gradient(135deg, #ED64A6 0%, #9F7AEA 50%, #63B3ED 100%)',
      bodyConnector: '#FBB6CE',
      tailFill: '#B794F4',
    },
  },
  {
    id: 'rajah',
    name: 'Rajah',
    subtitle: 'Golden Tiger',
    description: 'A regal tiger feline with striking black stripes. Bold, brave, and master of every room.',
    emoji: '🐯',
    unlockCondition: {
      type: 'level',
      value: 9,
      text: 'Reach Level 9',
    },
    colors: {
      headFill: '#F6AD55',
      earOuter: '#DD6B20',
      earInner: '#FBD38D',
      eyes: '#319795',
      nose: '#C53030',
      whiskers: '#1A202C',
      stripes: '#1A202C',
      patchType: 'tiger',
      bodyBg: 'linear-gradient(135deg, #ED8936 0%, #C05621 100%)',
      bodyConnector: '#FBD38D',
      tailFill: '#C05621',
    },
  },
  {
    id: 'nyan',
    name: 'Nyan',
    subtitle: 'Rainbow Stretcher',
    description: 'Leaves a continuous rainbow stream behind as it zooms across the puzzle floor!',
    emoji: '🌈',
    unlockCondition: {
      type: 'level',
      value: 12,
      text: 'Reach Level 12',
    },
    colors: {
      headFill: '#FC8181',
      earOuter: '#F6AD55',
      earInner: '#FFF5F0',
      eyes: '#2B6CB0',
      nose: '#ED64A6',
      whiskers: '#FFFFFF',
      patchType: 'nyan',
      bodyBg: 'linear-gradient(90deg, #FF4B4B, #FF8F00, #E6C600, #2ECC71, #3498DB, #9B59B6)',
      bodyConnector: '#FFFFFF',
      tailFill: '#FF4B4B',
    },
  },
];

export const DEFAULT_SKIN_ID = 'snowball';

export function getSkinById(id: string, customImageUrl?: string): CatSkin {
  const baseSkin = CAT_SKINS.find(s => s.id === id) || CAT_SKINS[0];
  if (baseSkin.id === 'custom_photo' && customImageUrl) {
    return {
      ...baseSkin,
      customImageUrl,
    };
  }
  return baseSkin;
}

export function isSkinUnlocked(skin: CatSkin, currentLevel: number, totalScore: number, totalTreats: number): boolean {
  switch (skin.unlockCondition.type) {
    case 'free':
      return true;
    case 'level':
      return currentLevel >= skin.unlockCondition.value;
    case 'score':
      return totalScore >= skin.unlockCondition.value;
    case 'treats':
      return totalTreats >= skin.unlockCondition.value;
    default:
      return true;
  }
}
