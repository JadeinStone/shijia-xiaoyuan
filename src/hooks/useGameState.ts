// 《石家小院 Demo》核心状态管理

'use client';

import { useState, useCallback, useEffect } from 'react';
import type {
  GamePhase,
  GameSave,
  PlayerInfo,
  DreamAnswers,
  CoreAttributes,
  HiddenAttributes,
  CoreAttribute,
  HiddenAttribute,
  Activity,
  ActivityBranch,
  ActivityRecord,
  Season,
  AttributeChange,
  GameAttribute,
} from '@/types/game';
import { saveGame, loadGame } from '@/lib/storage';

// ============ 初始值 ============

const INITIAL_CORE: CoreAttributes = { '心性': 0, '定力': 0, '智慧': 0 };
const INITIAL_HIDDEN: HiddenAttributes = { '参悟': 0, '福缘': 0, '机缘': 0, '气感': 0 };

const INITIAL_SAVE: GameSave = {
  phase: 'title',
  player: { name: '', gender: 'male' },
  dreamAnswers: { q1: 0, q2: 0, q3: 0 },
  coreAttributes: { ...INITIAL_CORE },
  hiddenAttributes: { ...INITIAL_HIDDEN },
  currentSeasonIndex: 0,
  currentNodeIndex: 0,
  activitiesThisSeason: [],
  completedActivities: [],
  completedSeasons: [],
  unlockedAchievements: [],
  hasCompleted: false,
};

// ============ 跨轮次成就持久化 ============

const ACHIEVEMENT_STORAGE_KEY = 'shijia_accumulated_achievements';
const PLAY_COUNT_KEY = 'shijia_play_count';

function loadAccumulatedAchievements(): string[] {
  try {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

function saveAccumulatedAchievements(achievements: string[]) {
  try {
    if (typeof window === 'undefined') return;
    localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(achievements));
  } catch { /* ignore */ }
}

function loadPlayCount(): number {
  try {
    if (typeof window === 'undefined') return 0;
    const data = localStorage.getItem(PLAY_COUNT_KEY);
    return data ? parseInt(data, 10) : 0;
  } catch { return 0; }
}

function incrementPlayCount(): number {
  try {
    if (typeof window === 'undefined') return 0;
    const current = loadPlayCount();
    const next = current + 1;
    localStorage.setItem(PLAY_COUNT_KEY, String(next));
    return next;
  } catch { return 0; }
}

// ============ Hook ============

export function useGameState() {
  const [state, setState] = useState<GameSave>(() => ({ ...INITIAL_SAVE }));

  // 客户端挂载后从 localStorage 恢复存档
  const [loaded, setLoaded] = useState(false);
  const [hasSave, setHasSave] = useState(false); // 是否有可继续的存档
  const [accumulatedAchievements, setAccumulatedAchievements] = useState<string[]>([]);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    // 加载跨轮次数据
    setAccumulatedAchievements(loadAccumulatedAchievements());
    setPlayCount(loadPlayCount());

    const saved = loadGame();
    if (saved) {
      // 合并存档数据
      const merged: GameSave = {
        ...INITIAL_SAVE,
        ...saved,
        coreAttributes: { ...INITIAL_CORE, ...(saved.coreAttributes || {}) },
        hiddenAttributes: { ...INITIAL_HIDDEN, ...(saved.hiddenAttributes || {}) },
        completedActivities: saved.completedActivities || [],
        completedSeasons: saved.completedSeasons || [],
        activitiesThisSeason: saved.activitiesThisSeason || [],
        unlockedAchievements: saved.unlockedAchievements || [],
        dreamAnswers: saved.dreamAnswers || { q1: 0, q2: 0, q3: 0 },
      };

      if (saved.phase !== 'title' && saved.player.name) {
        // 有存档且不在标题画面 → 保存原始阶段，先显示标题画面
        merged.savedPhase = saved.phase;
        merged.phase = 'title';
        setHasSave(true);
      }

      // 已有savedPhase说明上次刷新后还没继续过
      if (saved.savedPhase && saved.phase === 'title') {
        setHasSave(true);
      }

      setState(merged);
    }
    setLoaded(true);
  }, []);

  // 自动存档（仅在加载完成后）
  useEffect(() => {
    if (loaded) saveGame(state);
  }, [state, loaded]);

  // ============ 派生状态 ============

  const currentSeason: Season = (['spring', 'summer', 'autumn', 'winter'] as Season[])[state.currentSeasonIndex] || 'spring';

  const currentSeasonCompleted = (state.completedSeasons || []).includes(currentSeason);

  const allSeasonsCompleted = (state.completedSeasons || []).length >= 4;

  // ============ 操作方法 ============

  const setPhase = useCallback((phase: GamePhase) => {
    setState(prev => ({ ...prev, phase }));
  }, []);

  const setPlayerInfo = useCallback((info: PlayerInfo) => {
    setState(prev => ({ ...prev, player: info }));
  }, []);

  const setDreamAnswers = useCallback((answers: DreamAnswers) => {
    setState(prev => {
      const newCore = { ...INITIAL_CORE };
      const newHidden = { ...INITIAL_HIDDEN };

      // Q1 属性映射
      const q1Map: Record<number, { core: Partial<CoreAttributes>; hidden: Partial<HiddenAttributes> }> = {
        1: { core: { '定力': 3 }, hidden: { '参悟': 1 } },
        2: { core: { '心性': 3 }, hidden: { '参悟': 1 } },
        3: { core: { '智慧': 3 }, hidden: { '机缘': 1 } },
        4: { core: { '心性': 2, '智慧': 1 }, hidden: { '参悟': 1 } },
      };
      // Q2 属性映射
      const q2Map: Record<number, { core: Partial<CoreAttributes>; hidden: Partial<HiddenAttributes> }> = {
        1: { core: { '定力': 3 }, hidden: { '气感': 1 } },
        2: { core: { '心性': 3 }, hidden: { '气感': 1 } },
        3: { core: { '智慧': 3 }, hidden: { '参悟': 1 } },
        4: { core: { '智慧': 2, '心性': 1 }, hidden: { '福缘': 1 } },
      };
      // Q3 属性映射
      const q3Map: Record<number, { core: Partial<CoreAttributes>; hidden: Partial<HiddenAttributes> }> = {
        1: { core: { '定力': 3 }, hidden: { '福缘': 1 } },
        2: { core: { '心性': 3 }, hidden: { '福缘': 1 } },
        3: { core: { '智慧': 3 }, hidden: { '参悟': 1 } },
        4: { core: { '智慧': 2, '心性': 1 }, hidden: { '机缘': 2 } },
      };

      const apply = (map: Record<number, { core: Partial<CoreAttributes>; hidden: Partial<HiddenAttributes> }>, answer: number) => {
        const m = map[answer];
        if (!m) return;
        for (const [k, v] of Object.entries(m.core)) {
          newCore[k as CoreAttribute] = (newCore[k as CoreAttribute] || 0) + v;
        }
        for (const [k, v] of Object.entries(m.hidden)) {
          newHidden[k as HiddenAttribute] = (newHidden[k as HiddenAttribute] || 0) + v;
        }
      };

      apply(q1Map, answers.q1);
      apply(q2Map, answers.q2);
      apply(q3Map, answers.q3);

      // 隐藏属性随机初始化1~3
      for (const key of Object.keys(newHidden) as HiddenAttribute[]) {
        newHidden[key] += Math.floor(Math.random() * 3) + 1;
      }

      return {
        ...prev,
        dreamAnswers: answers,
        coreAttributes: newCore,
        hiddenAttributes: newHidden,
      };
    });
  }, []);

  /** 应用属性变化 */
  const applyChanges = useCallback((changes: AttributeChange[]) => {
    setState(prev => {
      const newCore = { ...prev.coreAttributes };
      const newHidden = { ...prev.hiddenAttributes };

      for (const change of changes) {
        const attr = change.attribute;
        if (attr in newCore) {
          newCore[attr as CoreAttribute] = Math.max(0, Math.min(100, newCore[attr as CoreAttribute] + change.delta));
        } else if (attr in newHidden) {
          newHidden[attr as HiddenAttribute] = Math.max(0, Math.min(100, newHidden[attr as HiddenAttribute] + change.delta));
        }
      }

      return { ...prev, coreAttributes: newCore, hiddenAttributes: newHidden };
    });
  }, []);

  /** 记录活动选择 */
  const recordActivity = useCallback((activity: Activity, branch: ActivityBranch, season: Season) => {
    setState(prev => ({
      ...prev,
      completedActivities: [...prev.completedActivities, { activity, branch, season }],
      activitiesThisSeason: [...prev.activitiesThisSeason, activity],
    }));
  }, []);

  /** 设置当季活动 */
  const setCurrentActivity = useCallback((activity: Activity | undefined) => {
    setState(prev => ({ ...prev, currentActivity: activity }));
  }, []);

  /** 设置当前活动分支 */
  const setCurrentActivityBranch = useCallback((branch: ActivityBranch | undefined) => {
    setState(prev => ({ ...prev, currentActivityBranch: branch }));
  }, []);

  /** 推进到下一个季节 */
  const advanceSeason = useCallback(() => {
    setState(prev => {
      const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
      const current = seasons[prev.currentSeasonIndex];
      const newCompleted = prev.completedSeasons.includes(current)
        ? prev.completedSeasons
        : [...prev.completedSeasons, current];
      const nextIndex = prev.currentSeasonIndex + 1;

      if (nextIndex >= 4) {
        // 一年结束，进入结局
        return {
          ...prev,
          completedSeasons: newCompleted,
          phase: 'ending_ceremony',
          currentSeasonIndex: 3,
          activitiesThisSeason: [],
          currentActivity: undefined,
          currentActivityBranch: undefined,
        };
      }

      return {
        ...prev,
        completedSeasons: newCompleted,
        currentSeasonIndex: nextIndex,
        activitiesThisSeason: [],
        currentActivity: undefined,
        currentActivityBranch: undefined,
        phase: 'season_card',
      };
    });
  }, []);

  /** 设置节点索引 */
  const setNodeIndex = useCallback((index: number) => {
    setState(prev => ({ ...prev, currentNodeIndex: index }));
  }, []);

  /** 解锁成就 */
  const unlockAchievements = useCallback((ids: string[]) => {
    setState(prev => {
      const newUnlocked = [...new Set([...prev.unlockedAchievements, ...ids])];
      return { ...prev, unlockedAchievements: newUnlocked };
    });
  }, []);

  /** 标记通关 */
  const markCompleted = useCallback(() => {
    setState(prev => ({ ...prev, hasCompleted: true }));
  }, []);

  /** 继续游戏：恢复到存档的原始阶段 */
  const continueGame = useCallback(() => {
    setState(prev => {
      if (prev.savedPhase) {
        const { savedPhase, ...rest } = prev;
        return { ...rest, phase: savedPhase };
      }
      return prev;
    });
    setHasSave(false);
  }, []);

  /** 重开游戏 */
  const restart = useCallback(() => {
    setState(prev => {
      // 将本轮成就合并到跨轮次累积成就
      const currentAchievements = prev.unlockedAchievements || [];
      const existing = loadAccumulatedAchievements();
      const merged = [...new Set([...existing, ...currentAchievements])];
      saveAccumulatedAchievements(merged);

      // 增加游玩次数
      const newCount = incrementPlayCount();

      const wasCompleted = prev.hasCompleted;
      const newSave: GameSave = {
        ...INITIAL_SAVE,
        hasCompleted: false,
        unlockedAchievements: wasCompleted ? ['zailai'] : [],
      };
      // 如果是通关后重来，也把"再来"加入累积
      if (wasCompleted) {
        const withZailai = [...new Set([...merged, 'zailai'])];
        saveAccumulatedAchievements(withZailai);
      }

      // 用 setTimeout 更新累积成就和游玩次数状态（避免在setState中调用setState）
      setTimeout(() => {
        setAccumulatedAchievements(loadAccumulatedAchievements());
        setPlayCount(newCount);
      }, 0);

      return newSave;
    });
    setHasSave(false);
  }, []);

  /** 游戏结束后回到标题（不清除存档数据，但标记hasSave为false） */
  const backToTitle = useCallback(() => {
    setHasSave(false);
  }, []);

  return {
    state,
    loaded,
    hasSave,
    currentSeason,
    currentSeasonCompleted,
    allSeasonsCompleted,
    accumulatedAchievements,
    playCount,
    setPhase,
    setPlayerInfo,
    setDreamAnswers,
    applyChanges,
    recordActivity,
    setCurrentActivity,
    setCurrentActivityBranch,
    advanceSeason,
    setNodeIndex,
    unlockAchievements,
    markCompleted,
    continueGame,
    restart,
    backToTitle,
  };
}
