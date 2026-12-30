// 《石家小院 Demo》叙事文本框
// 打字机效果 + 3行分页

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface NarrativeBoxProps {
  text: string;
  speakerName?: string;
  speakerId?: string;
  onComplete?: () => void;
  showContinue?: boolean;
}

// 估算手机端每行约18-20个汉字，3行约55字，保守取55字分页
const CHARS_PER_PAGE = 55;

function splitTextIntoPages(text: string): string[] {
  if (text.length <= CHARS_PER_PAGE) return [text];

  const pages: string[] = [];
  let remaining = text;

  while (remaining.length > 0) {
    if (remaining.length <= CHARS_PER_PAGE) {
      pages.push(remaining);
      break;
    }

    // 在目标长度附近找合适的断句点
    const searchRange = 30;
    let breakIndex = -1;

    // 优先在句号、感叹号、问号后断句
    for (let i = CHARS_PER_PAGE; i >= CHARS_PER_PAGE - searchRange && i > 0; i--) {
      const char = remaining[i - 1];
      if ('。！？；\n'.includes(char)) {
        breakIndex = i;
        break;
      }
    }

    // 其次在逗号后断句
    if (breakIndex === -1) {
      for (let i = CHARS_PER_PAGE; i >= CHARS_PER_PAGE - searchRange && i > 0; i--) {
        const char = remaining[i - 1];
        if ('，、'.includes(char)) {
          breakIndex = i;
          break;
        }
      }
    }

    // 最后在空格处断句
    if (breakIndex === -1) {
      for (let i = CHARS_PER_PAGE; i >= CHARS_PER_PAGE - searchRange && i > 0; i--) {
        if (remaining[i - 1] === ' ') {
          breakIndex = i;
          break;
        }
      }
    }

    // 实在找不到断点就硬切
    if (breakIndex === -1) {
      breakIndex = CHARS_PER_PAGE;
    }

    pages.push(remaining.slice(0, breakIndex));
    remaining = remaining.slice(breakIndex);
  }

  return pages;
}

export default function NarrativeBox({ text, onComplete, showContinue = true }: NarrativeBoxProps) {
  const [pages, setPages] = useState<string[]>([text]);
  const [currentPage, setCurrentPage] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 当text变化时，重新分页
  useEffect(() => {
    const newPages = splitTextIntoPages(text);
    setPages(newPages.length > 0 ? newPages : [text]);
    setCurrentPage(0);
    setDisplayedText('');
    setIsComplete(false);
    setIsTyping(true);
  }, [text]);

  // 当前页的打字机效果
  useEffect(() => {
    const pageText = pages[currentPage] || '';
    setDisplayedText('');
    setIsComplete(false);
    setIsTyping(true);

    if (!pageText) {
      setIsTyping(false);
      setIsComplete(true);
      return;
    }

    let index = 0;
    const typeChar = () => {
      if (index < pageText.length) {
        setDisplayedText(pageText.slice(0, index + 1));
        index++;
        timerRef.current = setTimeout(typeChar, 35);
      } else {
        setIsTyping(false);
        setIsComplete(true);
      }
    };

    timerRef.current = setTimeout(typeChar, 35);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentPage, pages]);

  const isLastPage = currentPage >= pages.length - 1;

  const handleClick = useCallback(() => {
    if (isTyping) {
      // Skip typing animation - show full current page
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setDisplayedText(pages[currentPage] || '');
      setIsTyping(false);
      setIsComplete(true);
    } else if (isComplete) {
      if (!isLastPage) {
        // Go to next page
        setCurrentPage(prev => prev + 1);
      } else if (onComplete) {
        // Last page - advance to next node
        onComplete();
      }
    }
  }, [isTyping, isComplete, isLastPage, currentPage, pages, onComplete]);

  return (
    <div
      className="w-full max-w-2xl mx-auto cursor-pointer select-none"
      onClick={handleClick}
    >
      <div className="bg-[rgba(20,18,15,0.85)] backdrop-blur-sm rounded-lg p-6 border border-[#8B7355]/20">
        <div
          className="text-[#F5F0E8] text-base leading-loose whitespace-pre-line font-serif overflow-hidden relative"
          style={{
            height: '7.5em',
          }}
        >
          <div>{displayedText}</div>
          {isComplete && showContinue && (
            <div className="absolute bottom-0 left-0 right-0 text-center pt-1">
              <span className="text-[#F5F0E8]/40 text-xs animate-pulse">
                {!isLastPage ? '点击继续 ▼' : (onComplete ? '点击继续 ▼' : '')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
