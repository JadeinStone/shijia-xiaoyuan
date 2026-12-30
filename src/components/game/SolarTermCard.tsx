// 《石家小院 Demo》季节过渡卡
// 季节名 + 背景 + 继续按钮

'use client';

import { useState, useEffect } from 'react';
import type { Season } from '@/types/game';
import { SeasonBackground } from './SeasonBackground';

interface SolarTermCardProps {
  solarTerm: string;
  season: Season;
  topic?: string;
  onContinue: () => void;
}

const SEASON_LABELS: Record<Season, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
};

export default function SolarTermCard({ solarTerm, season, topic, onContinue }: SolarTermCardProps) {
  const [fadeIn, setFadeIn] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setFadeIn(true);
    const timer = setTimeout(() => setShowContent(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      {/* 双层季节背景 */}
      <SeasonBackground season={season} />
      {/* 半透明遮罩 - 上部更轻透 */}
      <div className={`absolute inset-0 backdrop-blur-[2px]`} style={{ background: `linear-gradient(to bottom, rgba(20,15,10,0.1) 0%, rgba(20,15,10,0.3) 50%, rgba(20,15,10,0.6) 100%)` }} />
      
      <div className={`relative text-center max-w-md mx-auto px-6 transition-all duration-700 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        {/* 季节标记 */}
        <div className="text-white/20 text-8xl font-serif mb-2 select-none">
          {SEASON_LABELS[season]}
        </div>

        {/* 季节名 */}
        <h2 className="text-[#F5F0E8] text-4xl font-serif font-bold mb-4 drop-shadow-lg">
          {solarTerm}
        </h2>

        {/* 描述/课题 */}
        {topic && (
          <p className="text-[#F5F0E8]/70 text-base font-serif mb-8 leading-relaxed">
            {topic}
          </p>
        )}

        {/* 继续按钮 */}
        <button
          onClick={onContinue}
          className="mt-4 px-8 py-2.5 bg-white/10 border border-[#8B7355]/40 rounded-lg text-[#F5F0E8]/80 hover:bg-[rgba(139,115,85,0.15)] hover:text-[#F5F0E8] transition-all duration-200 font-serif"
        >
          继续修行
        </button>
      </div>
    </div>
  );
}
