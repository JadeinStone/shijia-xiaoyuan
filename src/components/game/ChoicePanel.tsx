// 《石家小院 Demo》选项面板
// 居中独立文本框风格，柔化边框

'use client';

interface ChoiceOptionDisplay {
  id: string;
  text: string;
}

interface ChoicePanelProps {
  options: ChoiceOptionDisplay[];
  onSelect: (id: string) => void;
  hint?: string;
}

export default function ChoicePanel({ options, onSelect }: ChoicePanelProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
      <div className="flex flex-col items-center gap-3 pointer-events-auto px-6 max-w-lg w-full max-h-[85vh] overflow-y-auto py-4">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className="
              w-full text-center px-6 py-4 rounded-lg transition-all duration-300
              font-serif text-sm tracking-wide
              backdrop-blur-sm
              text-[#F5F0E8]
              hover:text-[#F5F0E8]
              active:scale-[0.97]
              cursor-pointer touch-manipulation
            "
            style={{
              backgroundColor: 'rgba(20, 18, 15, 0.65)',
              boxShadow: '0 0 20px rgba(0, 0, 0, 0.3), inset 0 0 15px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(139, 115, 85, 0.2)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(196, 92, 72, 0.12)';
              e.currentTarget.style.boxShadow = '0 0 25px rgba(196, 92, 72, 0.2), inset 0 0 20px rgba(196, 92, 72, 0.05)';
              e.currentTarget.style.border = '1px solid rgba(196, 92, 72, 0.35)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(20, 18, 15, 0.65)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.3), inset 0 0 15px rgba(0, 0, 0, 0.1)';
              e.currentTarget.style.border = '1px solid rgba(139, 115, 85, 0.2)';
            }}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
