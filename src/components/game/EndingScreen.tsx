// 《石家小院 Demo》结局画面
// 两段式：题字（字画风格） → 成就（锦旗/贺卡卡片）

'use client';

import { useState, useEffect } from 'react';
import type { Inscription, Achievement, CoreAttributes } from '@/types/game';
import { DualLayerBackground } from './SeasonBackground';
import CultivationCard from './CultivationCard';

interface EndingScreenProps {
  playerName: string;
  gender: string;
  inscription: Inscription | null;
  achievements: Achievement[];
  onRestart: () => void;
  accumulatedAchievements?: string[];
  playCount?: number;
  coreAttributes?: CoreAttributes;
}

type EndingPhase = 'inscription' | 'achievements';

export default function EndingScreen({
  playerName,
  gender,
  inscription,
  achievements,
  onRestart,
  accumulatedAchievements = [],
  playCount = 0,
  coreAttributes,
}: EndingScreenProps) {
  const [phase, setPhase] = useState<EndingPhase>('inscription');
  const [fadeIn, setFadeIn] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [expandedAch, setExpandedAch] = useState<string | null>(null);
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    setFadeIn(true);
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, [phase]);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  // 跨轮次累积：将当前轮次解锁的与历史累积合并
  const accumulatedSet = new Set(accumulatedAchievements);
  achievements.forEach(a => { if (a.unlocked) accumulatedSet.add(a.id); });
  const totalAccumulatedCount = accumulatedSet.size;

  // 修行年数文案
  const yearText = playCount > 0
    ? `修行第${playCount + 1}年`
    : '修行第一年';

  // ---- 题字阶段 ----
  if (phase === 'inscription') {
    return (
      <div className={`min-h-screen relative flex items-center justify-center px-4 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
        {/* 冬景双层背景 */}
        <DualLayerBackground imageUrl="/shijia-xiaoyuan/scenes/winter.png" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(20,15,10,0.2) 0%, rgba(20,15,10,0.4) 40%, rgba(20,15,10,0.7) 65%, rgba(20,15,10,0.85) 100%)' }} />

        <div className={`relative max-w-lg w-full flex flex-col items-center transition-all duration-700 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {/* 字画卷轴 */}
          <div className="relative w-full max-w-sm">
            {/* 卷轴顶部横杆 */}
            <div className="h-3 bg-gradient-to-b from-[#8B6914] to-[#6B4F10] rounded-t-sm shadow-lg" />
            <div className="h-1 bg-[#A07818]" />

            {/* 画心 — 宣纸质感 */}
            <div className="bg-[#F5F0E0] py-16 px-8 relative overflow-hidden"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
                boxShadow: 'inset 0 0 60px rgba(139,115,85,0.15)',
              }}
            >
              {/* 印章（右上角小红方印） */}
              <div className="absolute top-6 right-6 w-10 h-10 border-2 border-[#C45C48] rotate-3 flex items-center justify-center">
                <span className="text-[#C45C48] text-xs font-serif font-bold">石</span>
              </div>

              {/* 题字正文 */}
              <div className="text-center">
                <div
                  className="text-5xl md:text-6xl text-[#1a1a1a] font-serif tracking-[0.3em] leading-relaxed"
                  style={{
                    fontFamily: "'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",
                    textShadow: '2px 2px 4px rgba(20,15,10,0.15)',
                  }}
                >
                  {inscription?.text || '道'}
                </div>
              </div>

              {/* 落款 */}
              {inscription?.attribution && (
                <div className="text-right mt-8 pr-2">
                  <span
                    className="text-sm text-[#3a3a3a] font-serif"
                    style={{ fontFamily: "'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive" }}
                  >
                    {inscription.attribution}
                  </span>
                </div>
              )}
            </div>

            {/* 卷轴底部横杆 */}
            <div className="h-1 bg-[#A07818]" />
            <div className="h-3 bg-gradient-to-b from-[#6B4F10] to-[#8B6914] rounded-b-sm shadow-lg" />

            {/* 卷轴绳 */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4 h-6 flex flex-col items-center">
              <div className="w-3 h-3 border-2 border-[#8B6914] rounded-full" />
              <div className="w-0.5 h-3 bg-[#8B6914]" />
            </div>
          </div>

          {/* 老师的话 */}
          <div className="mt-12 text-center space-y-3">
            <p className="text-[#F5F0E8]/60 text-sm font-serif italic">
              老师写了一幅字，送给你。
            </p>
            {inscription?.explanation && (
              <p className="text-[#F5F0E8]/80 text-base font-serif leading-relaxed max-w-sm">
                &ldquo;{inscription.explanation}&rdquo;
              </p>
            )}
          </div>

          <button
            onClick={() => { setPhase('achievements'); setFadeIn(false); setShowContent(false); }}
            className="mt-10 px-8 py-3 border border-[#8B7355] rounded-lg text-[#F5F0E8] hover:bg-[rgba(139,115,85,0.15)] transition-all duration-200 font-serif"
          >
            查看成就
          </button>
        </div>
      </div>
    );
  }

  // ---- 成就阶段（锦旗/贺卡卡片） ----
  return (
    <div className={`min-h-screen relative flex items-center justify-center px-4 py-8 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      {/* 冬景双层背景 */}
      <DualLayerBackground imageUrl="/shijia-xiaoyuan/scenes/winter.png" />
      <div className="absolute inset-0 bg-black/60" />

      <div className={`relative max-w-lg w-full space-y-6 transition-all duration-700 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div className="text-center space-y-1">
          <h2 className="text-2xl text-[#F5F0E8] font-serif">成就结算</h2>
          <p className="text-sm text-[#F5F0E8]/50">
            本轮解锁 {unlockedCount} / {achievements.length}
          </p>
          {playCount > 0 && (
            <p className="text-xs text-[#C45C48]/70 font-serif">
              {yearText} · 累计 {totalAccumulatedCount} / {achievements.length}
            </p>
          )}
        </div>

        {/* 成就锦旗网格 */}
        <div className="grid grid-cols-3 gap-3">
          {achievements.map(ach => {
            const isExpanded = expandedAch === ach.id;
            // 跨轮次：已累积解锁也算解锁
            const isAccumulated = accumulatedSet.has(ach.id);
            const showUnlocked = ach.unlocked || isAccumulated;
            return (
              <button
                key={ach.id}
                onClick={() => setExpandedAch(isExpanded ? null : ach.id)}
                className={`relative p-3 rounded-lg border-2 transition-all duration-300 flex flex-col items-center gap-1.5 ${
                  showUnlocked
                    ? isExpanded
                      ? 'border-[#C45C48] bg-[rgba(196,92,72,0.15)] shadow-lg shadow-[#C45C48]/10 col-span-3 row-span-1 flex-row justify-center gap-4 py-4'
                      : 'border-[#C45C48]/40 bg-[rgba(196,92,72,0.08)] hover:border-[#C45C48]/70 hover:bg-[rgba(196,92,72,0.12)] cursor-pointer'
                    : 'border-[#8B7355]/15 bg-[rgba(20,18,15,0.3)] cursor-default'
                }`}
              >
                {/* 锦旗小图标 */}
                <span className={`text-xl ${showUnlocked ? '' : 'grayscale opacity-30'}`}>
                  {showUnlocked ? ach.icon : '🏳️'}
                </span>

                {/* 成就名 */}
                <span className={`text-xs font-serif text-center leading-tight ${
                  showUnlocked ? 'text-[#F5F0E8]' : 'text-[#F5F0E8]/25'
                }`}>
                  {showUnlocked ? ach.name : '???'}
                </span>

                {/* 非本轮解锁但历史累积的标记 */}
                {isAccumulated && !ach.unlocked && (
                  <span className="text-[8px] text-[#8B7355]/60 font-serif">往年获</span>
                )}

                {/* 展开后的描述 */}
                {isExpanded && showUnlocked && (
                  <span className="text-xs text-[#F5F0E8]/60 font-serif max-w-xs text-left leading-relaxed">
                    {ach.description}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 底部按钮 */}
        <div className="flex flex-col items-center gap-3 pt-2">
          <button
            className="px-6 py-2 text-sm text-[#F5F0E8]/40 border border-[#8B7355]/20 rounded-lg hover:text-[#F5F0E8]/60 hover:border-[#8B7355]/40 transition-all duration-200"
            onClick={() => alert('功能开发中，敬请期待')}
          >
            给小院加个鸡腿
          </button>

          <button
            className="px-6 py-2 text-sm text-[#F5F0E8]/40 border border-[#8B7355]/20 rounded-lg hover:text-[#F5F0E8]/60 hover:border-[#8B7355]/40 transition-all duration-200"
            onClick={() => setShowCard(true)}
          >
            生成修行图卡
          </button>

          {/* 修行图卡浮层 */}
          {showCard && (
            <CultivationCard
              playerName={playerName}
              gender={gender}
              playCount={playCount}
              achievements={achievements}
              accumulatedAchievements={accumulatedAchievements}
              inscription={inscription}
              coreAttributes={coreAttributes || { 心性: 50, 定力: 50, 智慧: 50 }}
              onClose={() => setShowCard(false)}
            />
          )}

          <button
            onClick={onRestart}
            className="px-10 py-3 border border-[#8B7355] rounded-lg text-[#F5F0E8] text-lg hover:bg-[rgba(139,115,85,0.15)] transition-all duration-200 font-serif mt-1"
          >
            再来一年
          </button>
        </div>
      </div>
    </div>
  );
}
