// 《石家小院 Demo》成就浮层
// 游戏中可随时查看已累积的成就

'use client';

import { useState } from 'react';
import { ACHIEVEMENT_DEFS } from '@/data/config';

interface AchievementOverlayProps {
  accumulatedAchievements: string[];
  playCount: number;
  onClose: () => void;
}

export function AchievementOverlay({ accumulatedAchievements, playCount, onClose }: AchievementOverlayProps) {
  const [expandedAch, setExpandedAch] = useState<string | null>(null);

  const accumulatedSet = new Set(accumulatedAchievements);
  const totalUnlocked = accumulatedSet.size;

  const yearText = playCount > 0
    ? `修行第${playCount + 1}年`
    : '修行第一年';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* 半透明遮罩 */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* 成就面板 */}
      <div className="relative max-w-lg w-full max-h-[85vh] flex flex-col bg-[rgba(20,18,15,0.92)] rounded-xl border border-[#8B7355]/30 overflow-hidden">
        {/* 标题 */}
        <div className="text-center space-y-1 px-4 pt-5 pb-3 shrink-0">
          <h2 className="text-xl text-[#F5F0E8] font-serif">成就</h2>
          <p className="text-xs text-[#F5F0E8]/50">
            已解锁 {totalUnlocked} / {ACHIEVEMENT_DEFS.length}
          </p>
          {playCount > 0 && (
            <p className="text-xs text-[#C45C48]/60 font-serif">
              {yearText} · 跨轮次累积
            </p>
          )}
        </div>

        {/* 成就网格 */}
        <div className="grid grid-cols-3 gap-2.5 px-4 pb-4 overflow-y-auto flex-1">
          {ACHIEVEMENT_DEFS.map(ach => {
            const isExpanded = expandedAch === ach.id;
            const isUnlocked = accumulatedSet.has(ach.id);
            return (
              <button
                key={ach.id}
                onClick={() => setExpandedAch(isExpanded ? null : ach.id)}
                className={`relative p-2.5 rounded-lg border transition-all duration-300 flex flex-col items-center gap-1 ${
                  isUnlocked
                    ? isExpanded
                      ? 'border-[#C45C48] bg-[rgba(196,92,72,0.12)] shadow-lg shadow-[#C45C48]/10 col-span-3 row-span-1 flex-row justify-center gap-3 py-3'
                      : 'border-[#C45C48]/30 bg-[rgba(196,92,72,0.06)] hover:border-[#C45C48]/60 hover:bg-[rgba(196,92,72,0.10)] cursor-pointer'
                    : 'border-[#8B7355]/10 bg-[rgba(20,18,15,0.3)] cursor-default'
                }`}
              >
                <span className={`text-lg ${isUnlocked ? '' : 'grayscale opacity-25'}`}>
                  {isUnlocked ? ach.icon : '🏳️'}
                </span>
                <span className={`text-[10px] font-serif text-center leading-tight ${
                  isUnlocked ? 'text-[#F5F0E8]' : 'text-[#F5F0E8]/20'
                }`}>
                  {isUnlocked ? ach.name : '???'}
                </span>
                {isExpanded && isUnlocked && (
                  <span className="text-xs text-[#F5F0E8]/55 font-serif max-w-xs text-left leading-relaxed">
                    {ach.description}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 返回按钮 */}
        <div className="px-4 pb-4 pt-2 shrink-0">
          <button
            onClick={onClose}
            className="w-full py-2.5 border border-[#8B7355]/40 rounded-lg text-[#F5F0E8]/70 hover:bg-[rgba(139,115,85,0.15)] hover:text-[#F5F0E8] transition-all duration-200 font-serif text-sm"
          >
            返回游戏
          </button>
        </div>
      </div>
    </div>
  );
}
