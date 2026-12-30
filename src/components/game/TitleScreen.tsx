'use client';

import { DualLayerBackground } from './SeasonBackground';

interface TitleScreenProps {
  onStart: () => void;
  onContinue?: () => void;
  hasSave?: boolean;
}

export function TitleScreen({ onStart, onContinue, hasSave }: TitleScreenProps) {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* 双层背景 */}
      <DualLayerBackground imageUrl="/shijia-xiaoyuan/scenes/winter.png" />
      {/* 半透明遮罩 - 不拦截点击 */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(20,15,10,0.15) 0%, rgba(20,15,10,0.25) 40%, rgba(20,15,10,0.55) 65%, rgba(20,15,10,0.75) 100%)' }} />

      {/* 内容区 - 中间主体 */}
      <div className="relative z-10 text-center flex-1 flex flex-col items-center justify-center">
        <div className="text-center mb-12">
          {/* 标题 + Demo上标 */}
          <h1 className="text-white text-5xl font-serif font-bold mb-4 tracking-widest inline-flex items-start gap-0">
            <span className="relative">
              石家小院
              <span
                className="absolute -top-1 -right-6 text-[10px] font-normal text-white/35 tracking-wider border border-white/15 rounded-sm px-1 py-px leading-none"
                style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}
              >
                Demo
              </span>
            </span>
          </h1>
          <div className="w-20 h-px bg-white/30 mx-auto mb-4" />
          <p className="text-white/70 font-serif text-base leading-loose">
            冬至前夜，一梦入门。
          </p>
          <p className="text-white/50 font-serif text-sm mt-1">
            拜师青城山下，隐修的一年在小院儿会发生什么呢？
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          {hasSave && onContinue && (
            <button
              onClick={onContinue}
              className="px-10 py-3 bg-white/15 border border-white/30 rounded-lg text-white/90 hover:bg-white/25 hover:text-white transition-all duration-300 font-serif text-lg backdrop-blur-sm"
            >
              继续
            </button>
          )}
          <button
            onClick={onStart}
            className={`px-10 py-3 border rounded-lg transition-all duration-300 font-serif text-lg backdrop-blur-sm ${
              hasSave
                ? 'bg-white/5 border-white/15 text-white/60 hover:bg-white/10 hover:text-white/80'
                : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/15 hover:text-white'
            }`}
          >
            {hasSave ? '重新开始' : '开启修行之旅'}
          </button>
        </div>
      </div>

      {/* 底部固定区域 - 备注文案 + 制作人 */}
      <div className="relative z-10 w-full text-center pb-4">
        <p className="text-white/50 text-xs font-serif leading-relaxed">
          感遇在石家小院的美好时光。<br />
          本作品由AI生成初稿初版，仅供同门娱乐。
        </p>
        <p className="text-white/40 text-xs mt-3" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
          制作人：石含玉
        </p>
        <p className="text-white/25 text-[10px] mt-1" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
          2026.05.27 V1
        </p>
      </div>
    </div>
  );
}
