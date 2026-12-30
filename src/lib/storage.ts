// localStorage 存取工具
import type { GameSave } from '@/types/game';

const SAVE_KEY = 'shijia_game_save';
const ENDINGS_KEY = 'shijia_unlocked_endings';
const SAVE_VERSION = 3; // v3 = demo版4季流程重构

export function saveGame(state: GameSave): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...state, _version: SAVE_VERSION }));
  } catch {
    // localStorage满了或不可用，静默处理
    console.warn('Failed to save game state');
  }
}

export function loadGame(): GameSave | null {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // 版本不兼容则清除旧存档
      if (parsed._version && parsed._version < SAVE_VERSION) {
        localStorage.removeItem(SAVE_KEY);
        return null;
      }
      return parsed as GameSave;
    }
  } catch {
    console.warn('Failed to load game state');
  }
  return null;
}

export function clearGame(): void {
  localStorage.removeItem(SAVE_KEY);
}

/** 持久化解锁结局（跨存档保留） */
export function saveUnlockedEndings(endings: string[]): void {
  try {
    localStorage.setItem(ENDINGS_KEY, JSON.stringify(endings));
  } catch {
    console.warn('Failed to save unlocked endings');
  }
}

export function loadUnlockedEndings(): string[] {
  try {
    const saved = localStorage.getItem(ENDINGS_KEY);
    if (saved) {
      return JSON.parse(saved) as string[];
    }
  } catch {
    console.warn('Failed to load unlocked endings');
  }
  return [];
}
