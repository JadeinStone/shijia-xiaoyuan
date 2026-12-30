// 《石家小院 Demo》属性面板
// 核心属性 + 隐藏属性

'use client';

import { useState, useEffect } from 'react';
import type { CoreAttributes, HiddenAttributes, Season, CoreAttribute, HiddenAttribute } from '@/types/game';
import { SeasonBackground } from './SeasonBackground';
import { SEASON_DATA } from '@/data/config';

interface AttributePanelProps {
  coreAttributes: CoreAttributes;
  hiddenAttributes: HiddenAttributes;
  season: Season;
  isSeasonEnd?: boolean; // 是否季末总结
  onContinue: () => void;
}

const SEASON_NAMES: Record<Season, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
};

const CORE_LABELS: Record<CoreAttribute, { label: string; color: string }> = {
  '心性': { label: '心性', color: 'bg-rose-400/80' },
  '定力': { label: '定力', color: 'bg-blue-400/80' },
  '智慧': { label: '智慧', color: 'bg-amber-400/80' },
};

const HIDDEN_LABELS: Record<HiddenAttribute, { label: string; color: string }> = {
  '参悟': { label: '参悟', color: 'bg-purple-400/80' },
  '福缘': { label: '福缘', color: 'bg-pink-400/80' },
  '机缘': { label: '机缘', color: 'bg-teal-400/80' },
  '气感': { label: '气感', color: 'bg-cyan-400/80' },
};

export default function AttributePanel({ coreAttributes, hiddenAttributes, season, isSeasonEnd = false, onContinue }: AttributePanelProps) {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <div className={`min-h-screen relative flex items-center justify-center px-4 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      {/* 季节背景 */}
      <SeasonBackground season={season} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(20,15,10,0.15) 0%, rgba(20,15,10,0.3) 40%, rgba(20,15,10,0.65) 65%, rgba(20,15,10,0.8) 100%)' }} />
      <div className="relative max-w-lg w-full space-y-8">
        <h2 className="text-2xl text-[#F5F0E8] font-serif text-center">
          {isSeasonEnd ? `${SEASON_NAMES[season]}已过` : '气机流转'}
        </h2>

        {/* 核心属性 */}
        <div className="space-y-4">
          <div className="text-xs text-[#C45C48] uppercase tracking-wider">核心</div>
          {(Object.keys(coreAttributes) as CoreAttribute[]).map(attr => (
            <div key={attr} className="space-y-1">
              <div className="flex justify-between text-sm text-[#F5F0E8]">
                <span>{CORE_LABELS[attr].label}</span>
                <span>{coreAttributes[attr]}</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full ${CORE_LABELS[attr].color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${coreAttributes[attr]}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 隐藏属性 */}
        <div className="space-y-4">
          <div className="text-xs text-[#8B7355] uppercase tracking-wider">潜在</div>
          {(Object.keys(hiddenAttributes) as HiddenAttribute[]).map(attr => (
            <div key={attr} className="space-y-1">
              <div className="flex justify-between text-sm text-[#F5F0E8]/70">
                <span>{HIDDEN_LABELS[attr].label}</span>
                <span>{hiddenAttributes[attr]}</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full ${HIDDEN_LABELS[attr].color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${hiddenAttributes[attr]}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 继续按钮 */}
        <div className="flex justify-center pt-4">
          <button
            onClick={onContinue}
            className="px-8 py-3 border border-[#8B7355] rounded-lg text-[#F5F0E8] hover:bg-[rgba(139,115,85,0.15)] transition-all duration-200"
          >
            {isSeasonEnd ? '继续修行' : '继续'}
          </button>
        </div>
      </div>
    </div>
  );
}
