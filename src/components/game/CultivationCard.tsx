// 《石家小院》修行图卡 — 成就主题分享卡
'use client';

import { useRef, useCallback, useState, useEffect } from 'react';
import { domToPng } from 'modern-screenshot';
import type { Achievement, Inscription, CoreAttributes } from '@/types/game';
import { ACHIEVEMENT_DEFS, INSCRIPTIONS } from '@/data/config';

interface CultivationCardProps {
  playerName: string;
  gender: string;
  playCount: number;
  achievements: Achievement[];
  accumulatedAchievements: string[];
  inscription: Inscription | null;
  coreAttributes: CoreAttributes;
  onClose: () => void;
}

// 成就装饰位置 — 围绕人物但不重叠（集中在左右两侧，避开中心立绘区）
const FLOAT_POSITIONS = [
  { top: '8%', left: '4%', rotate: -12 },
  { top: '6%', right: '6%', rotate: 15 },
  { top: '24%', left: '2%', rotate: -8 },
  { top: '20%', right: '3%', rotate: 10 },
  { top: '42%', left: '0%', rotate: -18 },
  { top: '46%', right: '0%', rotate: 12 },
  { top: '62%', left: '3%', rotate: 7 },
  { top: '60%', right: '4%', rotate: -5 },
  { bottom: '24%', left: '6%', rotate: -14 },
  { bottom: '26%', right: '8%', rotate: 9 },
  { bottom: '12%', left: '15%', rotate: -3 },
  { bottom: '10%', right: '14%', rotate: 6 },
  { top: '34%', left: '-1%', rotate: 20 },
  { top: '32%', right: '1%', rotate: -16 },
  { top: '54%', left: '1%', rotate: -10 },
  { top: '52%', right: '2%', rotate: 14 },
  { bottom: '18%', left: '30%', rotate: -7 },
  { bottom: '16%', right: '28%', rotate: 4 },
];

export default function CultivationCard({
  playerName,
  gender,
  playCount,
  achievements,
  accumulatedAchievements,
  inscription,
  onClose,
}: CultivationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);

  // 累积成就集合
  const accumulatedSet = new Set(accumulatedAchievements);
  achievements.forEach(a => { if (a.unlocked) accumulatedSet.add(a.id); });
  const totalUnlocked = accumulatedSet.size;

  // 已解锁的成就
  const unlockedDefs = ACHIEVEMENT_DEFS.filter(def => accumulatedSet.has(def.id));

  // 题字
  const inscriptionText = inscription?.text || INSCRIPTIONS[0].text;

  // 年数文案
  const yearText = playCount > 0 ? `修行第${playCount + 1}年` : '修行第一年';

  // 玩家立绘
  const portraitSrc = gender === '女' ? '/shijia-xiaoyuan/portraits/player_female.png' : '/shijia-xiaoyuan/portraits/player_male.png';

  // 预加载图片为 base64，解决截图库跨域问题
  const [portraitBase64, setPortraitBase64] = useState<string>('');
  const [bgBase64, setBgBase64] = useState<string>('');

  useEffect(() => {
    const toBase64 = async (url: string): Promise<string> => {
      try {
        const resp = await fetch(url);
        const blob = await resp.blob();
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      } catch {
        return '';
      }
    };
    toBase64(portraitSrc).then(setPortraitBase64);
    toBase64('/shijia-xiaoyuan/scenes/dream.png').then(setBgBase64);
  }, [portraitSrc]);

  // 保存为图片
  const handleSave = useCallback(async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await domToPng(cardRef.current, {
        scale: 4,
        backgroundColor: '#0f0d0a',
      });
      const blob = await (await fetch(dataUrl)).blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `石家小院_修行图卡_${playerName}.png`;
      link.click();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error('保存图卡失败', err);
    } finally {
      setSaving(false);
    }
  }, [saving, playerName]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70"
      onClick={onClose}
    >
      <div className="relative w-[90vw] max-w-[380px] flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        {/* ===== 图卡本体 ===== */}
        <div
          ref={cardRef}
          className="relative w-full overflow-hidden rounded-xl"
          style={{
            aspectRatio: '3 / 4',
            background: 'linear-gradient(160deg, #1a1520 0%, #0f0d0a 40%, #1a1520 100%)',
          }}
        >
          {/* 背景装饰：山影 */}
          {bgBase64 && <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url('${bgBase64}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 30%',
              filter: 'blur(2px) brightness(0.4)',
            }}
          />}

          {/* 顶部朱砂红装饰条 */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C45C48]/60 to-transparent" />

          {/* 内容区 */}
          <div className="relative h-full flex flex-col items-center justify-between py-5 px-4">

            {/* —— 顶部：姓名 —— */}
            <div className="text-center">
              <div className="text-[#F5F0E8] text-xl font-serif tracking-[0.2em]"
                style={{ fontFamily: "'Noto Serif SC', 'Songti SC', serif" }}
              >
                {playerName}
              </div>
            </div>

            {/* —— 中部：彩色玩家立绘 + 成就装饰散落 —— */}
            <div className="relative flex-1 w-full flex items-center justify-center my-2">

              {/* 人物背后的暖色光晕 */}
              <div className="absolute w-52 h-52 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(196,92,72,0.15) 0%, rgba(139,115,85,0.08) 40%, transparent 70%)',
                }}
              />

              {/* 成就装饰元素：散落在人物两侧 */}
              {unlockedDefs.map((def, i) => {
                const pos = FLOAT_POSITIONS[i % FLOAT_POSITIONS.length];
                const colorMap: Record<string, string> = {
                  activity: 'rgba(196,92,72,0.9)',
                  special: 'rgba(168,130,200,0.9)',
                  attribute: 'rgba(180,160,100,0.9)',
                  milestone: 'rgba(100,160,180,0.9)',
                };
                const bgMap: Record<string, string> = {
                  activity: 'rgba(196,92,72,0.12)',
                  special: 'rgba(168,130,200,0.12)',
                  attribute: 'rgba(180,160,100,0.12)',
                  milestone: 'rgba(100,160,180,0.12)',
                };
                const accentColor = colorMap[def.category] || colorMap.activity;
                const bgColor = bgMap[def.category] || bgMap.activity;
                const animIdx = i % 3;

                return (
                  <div
                    key={def.id}
                    className={`absolute flex flex-col items-center float-badge-${animIdx}`}
                    style={{
                      top: pos.top,
                      left: pos.left,
                      right: pos.right,
                      bottom: pos.bottom,
                      transform: `rotate(${pos.rotate}deg)`,
                    }}
                  >
                    <div className="relative flex flex-col items-center px-1.5 py-1 rounded-md"
                      style={{
                        background: bgColor,
                        border: `1px solid ${accentColor.replace('0.9', '0.25')}`,
                        boxShadow: `0 0 8px ${accentColor.replace('0.9', '0.1')}`,
                        backdropFilter: 'blur(2px)',
                      }}
                    >
                      <span className="text-base leading-none">{def.icon}</span>
                      <span className="text-[7px] leading-tight mt-0.5 whitespace-nowrap font-serif"
                        style={{ color: accentColor, fontFamily: "'Noto Serif SC', serif" }}
                      >
                        {def.name}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* 彩色玩家立绘 */}
              {portraitBase64 && <img
                src={portraitBase64}
                alt="修行者"
                className="relative h-[55%] max-w-[50%] object-contain drop-shadow-lg z-10"
                style={{ filter: 'brightness(1.05) saturate(1.15)' }}
              />}
            </div>

            {/* —— 底部：题字 + 成就统计 —— */}
            <div className="w-full space-y-2">
              {/* 题字（仅显示字帖，不放解释说明） */}
              <div className="text-center">
                <span className="text-[#F5F0E8]/70 text-lg font-serif tracking-[0.3em]"
                  style={{ fontFamily: "'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive" }}
                >
                  {inscriptionText}
                </span>
              </div>

              {/* 成就统计 */}
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="text-[#C45C48] text-lg font-serif font-bold">{totalUnlocked}</div>
                  <div className="text-[#8B7355]/50 text-[8px]">已解锁</div>
                </div>
                <div className="w-px h-6 bg-[#8B7355]/20" />
                <div className="text-center">
                  <div className="text-[#F5F0E8]/40 text-lg font-serif font-bold">{ACHIEVEMENT_DEFS.length}</div>
                  <div className="text-[#8B7355]/50 text-[8px]">总成就</div>
                </div>
                <div className="w-px h-6 bg-[#8B7355]/20" />
                <div className="text-center">
                  <div className="text-[#F5F0E8]/40 text-lg font-serif font-bold">{playCount + 1}</div>
                  <div className="text-[#8B7355]/50 text-[8px]">修行年</div>
                </div>
              </div>
            </div>

            {/* 底部品牌 */}
            <div className="text-center pt-1">
              <span className="text-[#8B7355]/40 text-[8px] tracking-widest">
                石家小院 · DEMO
              </span>
            </div>
          </div>

          {/* 底部朱砂红装饰条 */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C45C48]/60 to-transparent" />
        </div>

        {/* ===== 操作按钮（不在图卡内） ===== */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2 text-sm text-[#F5F0E8] border border-[#8B7355] rounded-lg hover:bg-[rgba(139,115,85,0.15)] transition-all duration-200 font-serif disabled:opacity-40"
          >
            {saving ? '保存中...' : '保存图片'}
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm text-[#F5F0E8]/50 border border-[#8B7355]/30 rounded-lg hover:text-[#F5F0E8]/70 transition-all duration-200 font-serif"
          >
            返回
          </button>
        </div>
      </div>

      {/* 浮动动画样式 */}
      <style jsx>{`
        .float-badge-0 { animation: floatBadge0 3s ease-in-out infinite; }
        .float-badge-1 { animation: floatBadge1 4s ease-in-out infinite; }
        .float-badge-2 { animation: floatBadge2 5s ease-in-out infinite; }
        @keyframes floatBadge0 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes floatBadge1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes floatBadge2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
}
