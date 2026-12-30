'use client';

import { useState, useEffect, useCallback } from 'react';
import { DreamBackground } from './DreamBackground';

interface NameInputProps {
  onSubmit: (name: string, gender: 'male' | 'female') => void;
}

export function NameInput({ onSubmit }: NameInputProps) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowForm(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = useCallback(() => {
    if (!name.trim()) {
      setError('请写下你的名字');
      return;
    }
    if (!gender) {
      setError('请选择性别');
      return;
    }
    onSubmit(name.trim(), gender);
  }, [name, gender, onSubmit]);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center">
      {/* 梦境背景 */}
      <DreamBackground />
      {/* 冷色遮罩 */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(8,6,20,0.20) 0%, rgba(15,12,30,0.15) 30%, rgba(10,8,18,0.35) 60%, rgba(5,3,12,0.55) 100%)' }} />

      {/* 拜师帖图片 - 抠图，透明背景 */}
      <div className="relative mx-auto" style={{ maxWidth: '42vh' }}>
        <img
          src="/shijia-xiaoyuan/scenes/baishi.png"
          alt="拜师帖"
          style={{
            maxHeight: '45vh',
            maxWidth: '42vh',
            objectFit: 'contain',
            filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.5))',
          }}
        />
      </div>

      {/* 署名+性别+确认 - 拜师帖下方独立区域 */}
      {showForm && (
        <div className="relative mt-6 text-center">
          {/* 拜师人输入行 */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <span style={{ fontFamily: "'Noto Serif SC', 'Songti SC', serif", fontSize: '1.1rem', color: 'rgba(245,240,232,0.8)' }}>
              拜师人
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder="你的名字"
              maxLength={4}
              className="bg-transparent border-b-2 border-[rgba(245,240,232,0.35)] text-center text-[#F5F0E8] font-serif text-lg placeholder:text-[rgba(245,240,232,0.25)] focus:outline-none focus:border-[rgba(245,240,232,0.7)] transition-colors"
              style={{
                width: `${Math.max(name.length, 2) + 2}em`,
                minWidth: '5em',
                maxWidth: '7em',
                padding: '2px 6px',
              }}
              autoFocus
            />
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setGender('male'); setError(''); }}
                className={`text-sm px-3.5 py-1.5 rounded-sm border transition-all duration-200 font-serif ${
                  gender === 'male'
                    ? 'bg-[rgba(245,240,232,0.12)] border-[rgba(245,240,232,0.45)] text-[#F5F0E8]'
                    : 'bg-transparent border-[rgba(245,240,232,0.18)] text-[rgba(245,240,232,0.4)] hover:border-[rgba(245,240,232,0.3)]'
                }`}
              >
                男
              </button>
              <button
                onClick={() => { setGender('female'); setError(''); }}
                className={`text-sm px-3.5 py-1.5 rounded-sm border transition-all duration-200 font-serif ${
                  gender === 'female'
                    ? 'bg-[rgba(245,240,232,0.12)] border-[rgba(245,240,232,0.45)] text-[#F5F0E8]'
                    : 'bg-transparent border-[rgba(245,240,232,0.18)] text-[rgba(245,240,232,0.4)] hover:border-[rgba(245,240,232,0.3)]'
                }`}
              >
                女
              </button>
            </div>
          </div>

          {/* 错误提示 */}
          {error && (
            <p className="text-[#C45C48]/90 text-xs font-serif mb-2">{error}</p>
          )}

          {/* 确认按钮 */}
          <button
            onClick={handleSubmit}
            className="px-7 py-2.5 bg-transparent border border-[rgba(245,240,232,0.28)] rounded-sm text-[#F5F0E8]/75 hover:bg-[rgba(245,240,232,0.06)] hover:text-[#F5F0E8] hover:border-[rgba(245,240,232,0.45)] transition-all duration-200 font-serif text-base"
          >
            确认好了
          </button>
        </div>
      )}
    </div>
  );
}
