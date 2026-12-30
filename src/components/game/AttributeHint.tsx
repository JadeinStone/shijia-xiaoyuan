// 《石家小院 Demo》属性变化暗示
// 选中后短暂显示的情境化文字

'use client';

import { useEffect, useState } from 'react';

interface AttributeHintProps {
  text: string;
}

export default function AttributeHint({ text }: AttributeHintProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, [text]);

  if (!visible && !text) return null;

  return (
    <div
      className={`text-center text-sm italic text-[#F5F0E8]/60 font-serif transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      {text}
    </div>
  );
}
