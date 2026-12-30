'use client';

import { SEASON_BACKGROUNDS } from '@/data/config';
import type { Season } from '@/types/game';

type SeasonZh = '春' | '夏' | '秋' | '冬';

interface SeasonBackgroundProps {
  season: Season | SeasonZh;
  className?: string;
}

const SEASON_ZH_MAP: Record<string, SeasonZh> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
  春: '春',
  夏: '夏',
  秋: '秋',
  冬: '冬',
};

/**
 * 四季全屏背景图（竖版长图，cover填满不变形）
 */
export function SeasonBackground({ season, className = '' }: SeasonBackgroundProps) {
  const seasonZh = SEASON_ZH_MAP[season] || season;
  const bgUrl = SEASON_BACKGROUNDS[seasonZh];
  return (
    <div
      className={`absolute inset-0 bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${bgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
  );
}

/**
 * 通用全屏背景图
 */
export function DualLayerBackground({ imageUrl, className = '' }: { imageUrl: string; className?: string }) {
  return (
    <div
      className={`absolute inset-0 bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
  );
}
