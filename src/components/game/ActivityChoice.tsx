// 《石家小院 Demo》活动选择组件
// 居中独立文本框风格，半透明柔化边框

'use client';

import { useState, useEffect } from 'react';
import type { Activity, Season, ActivityDefinition } from '@/types/game';
import { SeasonBackground } from './SeasonBackground';
import { SEASON_DATA } from '@/data/config';

interface ActivityChoiceProps {
  season: Season;
  selectedActivities: Activity[];
  onSelect: (activity: Activity) => void;
  activityDefs: ActivityDefinition[];
}

export default function ActivityChoice({ season, selectedActivities, onSelect, activityDefs }: ActivityChoiceProps) {
  const [selected, setSelected] = useState<Activity | null>(null);
  const isSecondPick = selectedActivities.length >= 1;

  useEffect(() => {
    setSelected(null);
  }, [season]);

  const availableActivities = activityDefs.filter(
    def => !selectedActivities.includes(def.id)
  );

  const handleSelect = (activity: Activity) => {
    setSelected(activity);
  };

  const handleConfirm = () => {
    if (selected) {
      onSelect(selected);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-6">
      {/* 全屏季节背景 */}
      <SeasonBackground season={season} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(20,15,10,0.15) 0%, rgba(20,15,10,0.25) 40%, rgba(20,15,10,0.55) 65%, rgba(20,15,10,0.75) 100%)' }} />

      {/* 居中选项区域 */}
      <div className="relative flex flex-col items-center gap-3 max-w-lg w-full">
        {/* 季节标题 */}
        <div className="text-center mb-2">
          <h2 className="text-2xl text-[#F5F0E8] font-serif">
            {SEASON_DATA[season].name}日闲时
          </h2>
          {isSecondPick && (
            <p className="text-[#F5F0E8]/50 text-sm mt-1">
              已选：{selectedActivities.join('、')}
            </p>
          )}
        </div>

        {/* 每个活动一个独立文本框 - 更轻透明度，边框柔化融入 */}
        {availableActivities.map(def => {
          const isSelected = selected === def.id;

          return (
            <button
              key={def.id}
              onClick={() => handleSelect(def.id)}
              className={`
                w-full text-left px-6 py-4 rounded-lg transition-all duration-300
                font-serif
                backdrop-blur-sm
                ${isSelected
                  ? 'text-[#F5F0E8]'
                  : 'text-[#F5F0E8] hover:bg-[rgba(196,92,72,0.08)]'
                }
                active:scale-[0.97]
              `}
              style={isSelected ? {
                backgroundColor: 'rgba(196, 92, 72, 0.15)',
                boxShadow: '0 0 20px rgba(196, 92, 72, 0.2), inset 0 0 20px rgba(196, 92, 72, 0.05)',
                border: '1px solid rgba(196, 92, 72, 0.3)',
              } : {
                backgroundColor: 'rgba(20, 18, 15, 0.45)',
                boxShadow: '0 0 15px rgba(0, 0, 0, 0.2), inset 0 0 15px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(139, 115, 85, 0.15)',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{def.icon}</span>
                <div>
                  <div className="text-sm">{def.name}</div>
                  <div className="text-sm text-[#F5F0E8]/60 mt-0.5">{def.description}</div>
                </div>
              </div>
            </button>
          );
        })}

        {/* 确认按钮 */}
        {selected && (
          <button
            onClick={handleConfirm}
            className="
              w-full text-center px-6 py-4 rounded-lg transition-all duration-300
              font-serif text-sm tracking-wide
              text-[#F5F0E8]
              hover:bg-[rgba(196,92,72,0.3)]
              active:scale-[0.97]
            "
            style={{
              backgroundColor: 'rgba(196, 92, 72, 0.2)',
              boxShadow: '0 0 20px rgba(196, 92, 72, 0.15)',
              border: '1px solid rgba(196, 92, 72, 0.25)',
            }}
          >
            就这个了
          </button>
        )}
      </div>
    </div>
  );
}
