'use client';

/**
 * 梦境专属背景 — 夜色小院 + 蝴蝶光影动画
 * 用于入梦三问 + 梦醒阶段
 */

interface DreamBackgroundProps {
  className?: string;
}

export function DreamBackground({ className = '' }: DreamBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* 底层：夜色小院背景图 */}
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: 'url(/shijia-xiaoyuan/scenes/dream.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* 梦境氛围层：深蓝偏紫的夜色遮罩 */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(8,6,20,0.45) 0%, rgba(15,12,30,0.35) 30%, rgba(10,8,18,0.50) 60%, rgba(5,3,12,0.65) 100%)',
        }}
      />

      {/* 月光光晕 - 右上方 */}
      <div
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(180,190,220,0.12) 0%, rgba(120,130,180,0.05) 40%, transparent 70%)',
        }}
      />

      {/* 蝴蝶动画容器 */}
      <div className="absolute inset-0 pointer-events-none">
        {/* 蝴蝶1 - 大蝶，缓慢飘动 */}
        <div className="dream-butterfly dream-butterfly-1">
          <svg viewBox="0 0 40 40" width="28" height="28" style={{ filter: 'drop-shadow(0 0 6px rgba(180,170,220,0.4))' }}>
            <path d="M20 20 C14 10, 4 8, 8 16 C4 8, 10 2, 20 20" fill="rgba(180,170,220,0.25)" stroke="rgba(200,190,240,0.4)" strokeWidth="0.5" />
            <path d="M20 20 C26 10, 36 8, 32 16 C36 8, 30 2, 20 20" fill="rgba(170,160,210,0.25)" stroke="rgba(200,190,240,0.4)" strokeWidth="0.5" />
            <path d="M20 20 C16 26, 8 30, 12 24 C8 30, 14 34, 20 20" fill="rgba(160,150,200,0.2)" stroke="rgba(190,180,230,0.3)" strokeWidth="0.5" />
            <path d="M20 20 C24 26, 32 30, 28 24 C32 30, 26 34, 20 20" fill="rgba(160,150,200,0.2)" stroke="rgba(190,180,230,0.3)" strokeWidth="0.5" />
            <line x1="20" y1="18" x2="20" y2="22" stroke="rgba(200,190,240,0.5)" strokeWidth="0.5" />
          </svg>
        </div>

        {/* 蝴蝶2 - 小蝶，较快飘动 */}
        <div className="dream-butterfly dream-butterfly-2">
          <svg viewBox="0 0 40 40" width="18" height="18" style={{ filter: 'drop-shadow(0 0 4px rgba(200,180,160,0.35))' }}>
            <path d="M20 20 C14 10, 4 8, 8 16 C4 8, 10 2, 20 20" fill="rgba(200,180,160,0.2)" stroke="rgba(220,200,180,0.35)" strokeWidth="0.5" />
            <path d="M20 20 C26 10, 36 8, 32 16 C36 8, 30 2, 20 20" fill="rgba(190,170,150,0.2)" stroke="rgba(220,200,180,0.35)" strokeWidth="0.5" />
            <path d="M20 20 C16 26, 8 30, 12 24 C8 30, 14 34, 20 20" fill="rgba(180,160,140,0.15)" stroke="rgba(200,180,160,0.25)" strokeWidth="0.5" />
            <path d="M20 20 C24 26, 32 30, 28 24 C32 30, 26 34, 20 20" fill="rgba(180,160,140,0.15)" stroke="rgba(200,180,160,0.25)" strokeWidth="0.5" />
            <line x1="20" y1="18" x2="20" y2="22" stroke="rgba(220,200,180,0.4)" strokeWidth="0.5" />
          </svg>
        </div>

        {/* 蝴蝶3 - 极小，远处 */}
        <div className="dream-butterfly dream-butterfly-3">
          <svg viewBox="0 0 40 40" width="14" height="14" style={{ filter: 'drop-shadow(0 0 3px rgba(160,180,200,0.3))' }}>
            <path d="M20 20 C14 10, 4 8, 8 16 C4 8, 10 2, 20 20" fill="rgba(160,180,200,0.15)" stroke="rgba(180,200,220,0.25)" strokeWidth="0.5" />
            <path d="M20 20 C26 10, 36 8, 32 16 C36 8, 30 2, 20 20" fill="rgba(150,170,190,0.15)" stroke="rgba(180,200,220,0.25)" strokeWidth="0.5" />
            <path d="M20 20 C16 26, 8 30, 12 24 C8 30, 14 34, 20 20" fill="rgba(140,160,180,0.1)" stroke="rgba(160,180,200,0.2)" strokeWidth="0.5" />
            <path d="M20 20 C24 26, 32 30, 28 24 C32 30, 26 34, 20 20" fill="rgba(140,160,180,0.1)" stroke="rgba(160,180,200,0.2)" strokeWidth="0.5" />
            <line x1="20" y1="18" x2="20" y2="22" stroke="rgba(180,200,220,0.3)" strokeWidth="0.5" />
          </svg>
        </div>
      </div>

      {/* 梦境光影 - 缓慢脉动的柔光 */}
      <div
        className="absolute inset-0 pointer-events-none dream-glow"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 40% 35%, rgba(140,130,180,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none dream-glow-2"
        style={{
          background: 'radial-gradient(ellipse 40% 40% at 65% 55%, rgba(160,150,190,0.04) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
