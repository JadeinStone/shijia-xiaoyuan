// 《石家小院 Demo》游戏引擎
// 流程：标题 → 引子 → 入梦3问 → 命名 → 拜师 → 功课 → 4季循环 → 结局仪式 → 结局 → 再来

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { useAudioManager } from '@/hooks/useAudioManager';
import { AchievementOverlay } from './AchievementOverlay';
import type {
  GamePhase,
  GameNode,
  Activity,
  ActivityBranch,
  Season,
  AttributeChange,
  CharacterId,
} from '@/types/game';
import {
  INTRO_NODES,
  DREAM_Q1_NODES,
  DREAM_Q2_NODES,
  DREAM_Q3_NODES,
  DREAM_WAKE_NODES,
  APPRENTICE_NODES,
  RULES_NODES,
} from '@/data/intro';
import {
  MAIN_LINE_CHAPTERS,
  ACTIVITY_CHAPTERS,
  ENDING_CEREMONY_NODES,
} from '@/data/chapters';
import { drawInscription, evaluateAchievements } from '@/data/endings';
import { SEASON_DATA, ACTIVITY_DEFINITIONS, CHARACTER_PORTRAITS } from '@/data/config';

// 组件
import { TitleScreen } from './TitleScreen';
import { NameInput } from './NameInput';
import NarrativeBox from './NarrativeBox';
import ChoicePanel from './ChoicePanel';
import AttributePanel from './AttributePanel';
import AttributeHint from './AttributeHint';
import SolarTermCard from './SolarTermCard';
import ActivityChoice from './ActivityChoice';
import EndingScreen from './EndingScreen';
import { SeasonBackground } from './SeasonBackground';
import { DreamBackground } from './DreamBackground';

// ============ 阶段 → 节点序列映射 ============

function getNodesForPhase(phase: GamePhase): GameNode[] | null {
  switch (phase) {
    case 'intro': return INTRO_NODES;
    case 'dream_q1': return DREAM_Q1_NODES;
    case 'dream_q2': return DREAM_Q2_NODES;
    case 'dream_q3': return DREAM_Q3_NODES;
    case 'dream_wake': return DREAM_WAKE_NODES;
    case 'apprentice': return APPRENTICE_NODES;
    case 'rules': return RULES_NODES;
    default: return null;
  }
}

// ============ 游戏引擎 ============

export default function GameEngine() {
  const game = useGameState();
  const audio = useAudioManager();
  const { state, loaded, currentSeason } = game;

  // 本地渲染状态
  const [currentNodes, setCurrentNodes] = useState<GameNode[]>([]);
  const [localNodeIndex, setLocalNodeIndex] = useState(0);
  const [showAttributePanel, setShowAttributePanel] = useState(false);
  const [showAttributeHint, setShowAttributeHint] = useState(false);
  const [lastHintText, setLastHintText] = useState('');
  const [showSeasonCard, setShowSeasonCard] = useState(false);
  const [showActivityChoice, setShowActivityChoice] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  // 结局相关
  const [inscription, setInscription] = useState<ReturnType<typeof drawInscription> | null>(null);
  const [achievements, setAchievements] = useState<ReturnType<typeof evaluateAchievements>>([]);

  // 主线相关
  const [mainLineNodes, setMainLineNodes] = useState<GameNode[]>([]);
  const [inMainLine, setInMainLine] = useState(false);

  // 活动相关
  const [activityNodes, setActivityNodes] = useState<GameNode[]>([]);
  const [inActivity, setInActivity] = useState(false);

  // 引用
  const prevPhaseRef = useRef<GamePhase | null>(null);
  const prevSeasonRef = useRef<number | null>(null);
  const initializedRef = useRef(false);

  // ============ 阶段切换时加载节点 ============

  useEffect(() => {
    const phase = state.phase;
    const seasonIdx = state.currentSeasonIndex;

    // 首次渲染：必须加载当前阶段的节点
    if (!initializedRef.current) {
      initializedRef.current = true;
      prevPhaseRef.current = phase;
      prevSeasonRef.current = seasonIdx;
      // 继续加载（不return）
    } else if (phase === prevPhaseRef.current && seasonIdx === prevSeasonRef.current) {
      // 阶段未变则不重新加载
      return;
    }

    prevPhaseRef.current = phase;
    prevSeasonRef.current = seasonIdx;

    // 清理状态
    setShowAttributePanel(false);
    setShowAttributeHint(false);
    setShowActivityChoice(false);
    setInMainLine(false);
    setInActivity(false);

    const phaseNodes = getNodesForPhase(phase);
    if (phaseNodes) {
      setCurrentNodes(phaseNodes);
      setLocalNodeIndex(0);
      return;
    }

    // 季节循环阶段
    if (phase === 'season_card') {
      setShowSeasonCard(true);
      setCurrentNodes([]);
      setLocalNodeIndex(0);
      return;
    }

    if (phase === 'main_line') {
      const chapter = MAIN_LINE_CHAPTERS[currentSeason];
      if (chapter) {
        setMainLineNodes(chapter.nodes);
        setLocalNodeIndex(0);
        setInMainLine(true);
      }
      return;
    }

    if (phase === 'activity_select') {
      setShowActivityChoice(true);
      setCurrentNodes([]);
      setLocalNodeIndex(0);
      return;
    }

    if (phase === 'activity') {
      // 加载活动节点
      if (state.currentActivity) {
        const activityChapter = ACTIVITY_CHAPTERS[state.currentActivity]?.[currentSeason];
        if (activityChapter) {
          // 确定活动的说话人
          const rawSpeaker = activityChapter.speaker;
          let activitySpeaker: CharacterId = rawSpeaker === 'dynamic'
            ? (activityChapter.fellowStudent || '师兄')
            : (rawSpeaker || 'silhouette');

          // 将长文本按 \n\n 分段，每段一个节点，逐段显示
          const paragraphs = activityChapter.narrative
            .split(/\n\n+/)
            .map(p => p.trim())
            .filter(p => p.length > 0);
          const nodes: GameNode[] = [
            ...paragraphs.map(p => ({ type: 'narrative' as const, text: p, character: activitySpeaker })),
            {
              type: 'choice' as const,
              prompt: '',
              options: activityChapter.options.map(opt => ({
                id: opt.id,
                text: opt.text,
                effects: opt.effects,
                hint: opt.hint,
              })),
            },
          ];
          setActivityNodes(nodes);
          setLocalNodeIndex(0);
          setInActivity(true);
        }
      }
      return;
    }

    if (phase === 'attribute_summary') {
      setShowAttributePanel(true);
      return;
    }

    if (phase === 'ending_ceremony') {
      setCurrentNodes(ENDING_CEREMONY_NODES);
      setLocalNodeIndex(0);
      return;
    }

    if (phase === 'ending') {
      // 生成结局数据
      const insc = drawInscription();
      const achs = evaluateAchievements({
        coreAttributes: state.coreAttributes,
        hiddenAttributes: state.hiddenAttributes,
        activityRecords: state.completedActivities,
        dreamAnswers: state.dreamAnswers,
        hasCompleted: state.hasCompleted,
        isReplay: state.unlockedAchievements.includes('zailai'),
      });

      setInscription(insc);
      setAchievements(achs);

      // 解锁成就
      const unlockedIds = achs.filter(a => a.unlocked).map(a => a.id);
      if (unlockedIds.length > 0) {
        game.unlockAchievements(unlockedIds);
      }
      game.markCompleted();
      return;
    }
  }, [state.phase, state.currentSeasonIndex, currentSeason, state.currentActivity]);

  // ============ BGM 切换 ============
  const isDreamPhase = ['intro', 'dream_q1', 'dream_q2', 'dream_q3', 'dream_wake'].includes(state.phase);
  const isNamingPhase = state.phase === 'naming';
  const inGameplay = loaded && !['title', 'ending'].includes(state.phase);

  useEffect(() => {
    if (!inGameplay) {
      // 标题/结局画面：停止音乐
      return;
    }
    // 梦境阶段：梦蝶BGM
    if (isDreamPhase) {
      audio.playDreamBGM();
      return;
    }
    // 命名阶段保持梦蝶BGM（梦醒过渡）
    if (isNamingPhase) {
      return;
    }
    // 正式进入游戏：季节BGM
    if (currentSeason) {
      audio.playSeasonBGM(currentSeason);
    }
  }, [currentSeason, inGameplay, isDreamPhase, isNamingPhase, audio]);

  // ============ 当前显示的节点 ============

  const activeNodes = inMainLine ? mainLineNodes : inActivity ? activityNodes : currentNodes;
  const currentNode = activeNodes[localNodeIndex];

  // ============ 事件处理 ============

  /** 推进到下一个节点 */
  const advanceNode = useCallback(() => {
    const nextIndex = localNodeIndex + 1;
    if (nextIndex < activeNodes.length) {
      setLocalNodeIndex(nextIndex);
    } else {
      handleSequenceEnd();
    }
  }, [localNodeIndex, activeNodes]);

  /** 节点序列结束处理 */
  const handleSequenceEnd = useCallback(() => {
    const phase = state.phase;

    // 开场阶段：引子→梦→命名→拜师→功课→季节卡
    if (phase === 'intro') {
      game.setPhase('dream_q1');
    } else if (phase === 'dream_q1') {
      game.setPhase('dream_q2');
    } else if (phase === 'dream_q2') {
      game.setPhase('dream_q3');
    } else if (phase === 'dream_q3') {
      game.setPhase('dream_wake');
    } else if (phase === 'dream_wake') {
      game.setPhase('naming');
    } else if (phase === 'apprentice') {
      game.setPhase('rules');
    } else if (phase === 'rules') {
      game.setPhase('season_card');
    }
    // 主线完成 → 显示属性面板 → 然后进入活动选择
    else if (phase === 'main_line') {
      setInMainLine(false);
      game.setPhase('attribute_summary');
    }
    // 活动完成 → 记录 → 检查是否还需要第二个活动
    else if (phase === 'activity') {
      setInActivity(false);
      // 检查当季是否已有2个活动
      if ((state.activitiesThisSeason || []).length >= 2) {
        // 本季全部活动完成，显示属性总结
        game.setPhase('attribute_summary');
      } else {
        // 再选一个活动
        game.setPhase('activity_select');
      }
    }
    // 结局仪式完成 → 进入结局
    else if (phase === 'ending_ceremony') {
      game.setPhase('ending');
    }
  }, [state.phase, (state.activitiesThisSeason || []).length, game]);

  /** 处理选择 */
  const handleChoice = useCallback((optionId: string, effects: AttributeChange[], hint?: string) => {
    // 应用属性变化
    if (effects && effects.length > 0) {
      game.applyChanges(effects);
    }

    // 显示暗示
    if (hint) {
      setLastHintText(hint);
      setShowAttributeHint(true);
      setTimeout(() => setShowAttributeHint(false), 2000);
    }

    // 如果是活动选择的分支
    if (state.phase === 'activity' && state.currentActivity) {
      const branch = optionId.endsWith('_a') ? 'A' : optionId.endsWith('_b') ? 'B' : 'C';
      game.recordActivity(state.currentActivity, branch as ActivityBranch, currentSeason);
    }

    // 如果是入梦问题的选择
    if (state.phase === 'dream_q1' || state.phase === 'dream_q2' || state.phase === 'dream_q3') {
      const qNum = state.phase === 'dream_q1' ? 'q1' : state.phase === 'dream_q2' ? 'q2' : 'q3';
      // optionId format: q1_1, q2_3, q3_4 etc.
      const parts = optionId.split('_');
      const optionNum = parts.length > 1 ? parseInt(parts[1]) : 1;
      game.setDreamAnswers({
        ...state.dreamAnswers,
        [qNum]: optionNum || 1,
      });
    }

    // 推进
    advanceNode();
  }, [state.phase, state.currentActivity, state.dreamAnswers, currentSeason, game, advanceNode]);

  /** 命名完成 */
  const handleNameSubmit = useCallback((name: string, gender: 'male' | 'female') => {
    game.setPlayerInfo({ name, gender });
    game.setPhase('apprentice');
  }, [game]);

  /** 季节卡继续 → 主线 */
  const handleSeasonCardContinue = useCallback(() => {
    setShowSeasonCard(false);
    game.setPhase('main_line');
  }, [game]);

  /** 活动选择 */
  const handleActivitySelect = useCallback((activity: Activity) => {
    setShowActivityChoice(false);
    game.setCurrentActivity(activity);
    // 延迟一帧设置phase，确保currentActivity已更新
    setTimeout(() => {
      game.setPhase('activity');
    }, 0);
  }, [game]);

  /** 属性面板继续 → 根据上下文决定下一步 */
  const handleAttributePanelContinue = useCallback(() => {
    setShowAttributePanel(false);
    // 如果当季活动还没完成2个，进入活动选择
    if ((state.activitiesThisSeason || []).length < 2) {
      game.setPhase('activity_select');
    } else {
      // 2个活动完成，推进到下一季
      game.advanceSeason();
    }
  }, [game, state.activitiesThisSeason]);

  /** 重新开始 */
  const handleRestart = useCallback(() => {
    game.restart();
    // phase已在restart中重置为title
  }, [game]);

  // ============ 渲染 ============

  // 标题画面
  if (state.phase === 'title') {
    return <TitleScreen onStart={() => { game.restart(); game.setPhase('intro'); }} onContinue={game.hasSave ? () => game.continueGame() : undefined} hasSave={game.hasSave} />;
  }

  // 命名画面
  if (state.phase === 'naming') {
    return <NameInput onSubmit={handleNameSubmit} />;
  }

  // 季节卡
  if (showSeasonCard && state.phase === 'season_card') {
    const seasonInfo = SEASON_DATA[currentSeason];
    return (
      <SolarTermCard
        solarTerm={seasonInfo.name}
        season={currentSeason}
        topic={seasonInfo.description}
        onContinue={handleSeasonCardContinue}
      />
    );
  }

  // 活动选择
  if (showActivityChoice && state.phase === 'activity_select') {
    return (
      <ActivityChoice
        season={currentSeason}
        selectedActivities={state.activitiesThisSeason}
        onSelect={handleActivitySelect}
        activityDefs={ACTIVITY_DEFINITIONS}
      />
    );
  }

  // 属性面板
  if (showAttributePanel && state.phase === 'attribute_summary') {
    const isSeasonEnd = (state.activitiesThisSeason || []).length >= 2;
    return (
      <AttributePanel
        coreAttributes={state.coreAttributes}
        hiddenAttributes={state.hiddenAttributes}
        season={currentSeason}
        isSeasonEnd={isSeasonEnd}
        onContinue={handleAttributePanelContinue}
      />
    );
  }

  // 结局画面
  if (state.phase === 'ending') {
    return (
      <EndingScreen
        playerName={state.player.name}
        gender={state.player.gender}
        inscription={inscription}
        achievements={achievements}
        onRestart={handleRestart}
        accumulatedAchievements={game.accumulatedAchievements}
        playCount={game.playCount}
        coreAttributes={state.coreAttributes}
      />
    );
  }

  // 叙事 + 选择渲染
  if (!currentNode) {
    return null;
  }

  // (季节背景图由 SeasonBackground 组件处理)

  // 选项出现时隐藏立绘
  const isChoosing = currentNode.type === 'choice' || currentNode.type === 'activity_select' || currentNode.type === 'naming';

  // 当前立绘：命名前不显示玩家立绘，有指定角色用指定角色，否则默认显示玩家
  const activePortrait = (() => {
    // 选项阶段不显示立绘
    if (isChoosing) return null;
    const char = currentNode.type === 'dialogue'
      ? currentNode.speaker
      : currentNode.type === 'narrative'
        ? currentNode.character
        : undefined;
    // 有指定角色时显示该角色立绘
    if (char && char !== 'player') {
      return CHARACTER_PORTRAITS[char] || null;
    }
    // 命名前不显示玩家立绘
    if (!state.player.name) {
      return char === 'player' ? null : null;
    }
    // 默认显示玩家立绘
    return state.player.gender === 'female'
      ? CHARACTER_PORTRAITS.player_female
      : CHARACTER_PORTRAITS.player_male;
  })();

  // 梦境阶段使用专属背景（isDreamPhase 已在 BGM 切换处声明）

  // Hydration 安全：loaded 完成前渲染初始状态（与 SSR 一致）
  // loaded=false 时 state.phase='title'，SSR 也渲染 title，所以不会不匹配
  return (
    <div className="h-screen relative overflow-hidden">
      {/* 背景：梦境阶段用专属背景，其余用季节背景 */}
      {isDreamPhase ? (
        <DreamBackground className="z-0" />
      ) : (
        <SeasonBackground season={currentSeason} className="z-0 transition-opacity duration-1000" />
      )}
      {/* 半透明遮罩 - 梦境阶段用偏冷色，其余用暖色 */}
      <div className="absolute inset-0 z-[1]" style={isDreamPhase ? {
        background: 'linear-gradient(to bottom, rgba(8,6,20,0.25) 0%, rgba(15,12,30,0.20) 30%, rgba(10,8,18,0.40) 60%, rgba(5,3,12,0.60) 100%)',
      } : {
        background: 'linear-gradient(to bottom, rgba(20,15,10,0.15) 0%, rgba(20,15,10,0.25) 40%, rgba(20,15,10,0.55) 65%, rgba(20,15,10,0.75) 100%)',
      }} />
      {/* 立绘层 - 居中，在遮罩之上，独立合成层避免蓝色闪烁 */}
      {activePortrait && (
        <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none" style={{ isolation: 'isolate' }}>
          <img
            src={activePortrait}
            alt="角色立绘"
            className="max-h-[74vh] max-w-[78vw] object-contain"
            style={{ WebkitTransform: 'translateZ(0)', transform: 'translateZ(0)', willChange: 'transform' }}
          />
        </div>
      )}

      {/* 音量控制按钮 - 左上角 */}
      <button
        onClick={audio.toggleMute}
        className="absolute top-4 left-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/50 transition-colors backdrop-blur-sm"
        title={audio.isMuted ? '开启音乐' : '关闭音乐'}
      >
        {audio.isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5F0E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5F0E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>

      {/* 主内容 - 底部文字区 */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-8 px-4">
        <div className="max-w-2xl mx-auto w-full space-y-4">
          {/* 对话节点 */}
          {currentNode.type === 'dialogue' && (
            <NarrativeBox
              key={`${state.phase}-${localNodeIndex}`}
              text={currentNode.text.replace(/\{name\}/g, state.player.name || '弟子')}
              speakerName={currentNode.speakerName}
              speakerId={currentNode.speaker}
              onComplete={advanceNode}
            />
          )}

          {/* 叙事节点 */}
          {currentNode.type === 'narrative' && (
            <NarrativeBox
              key={`${state.phase}-${localNodeIndex}`}
              text={currentNode.text.replace(/\{name\}/g, state.player.name || '弟子')}
              speakerId={currentNode.character}
              onComplete={advanceNode}
            />
          )}

          {/* 选择节点 */}
          {currentNode.type === 'choice' && (
            <>
              {currentNode.prompt && (
                <NarrativeBox
                  key={`${state.phase}-${localNodeIndex}-prompt`}
                  text={currentNode.prompt.replace(/\{name\}/g, state.player.name || '弟子')}
                  showContinue={false}
                  onComplete={undefined}
                />
              )}
              <ChoicePanel
                options={currentNode.options.map(opt => ({
                  id: opt.id,
                  text: opt.text.replace(/\{name\}/g, state.player.name || '弟子'),
                }))}
                onSelect={(id) => {
                  const opt = currentNode.options.find(o => o.id === id);
                  if (opt) {
                    handleChoice(id, opt.effects || [], opt.hint);
                  }
                }}
              />
            </>
          )}

          {/* 过渡节点 */}
          {currentNode.type === 'transition' && (
            <div className="flex justify-center mt-6">
              <button
                onClick={advanceNode}
                className="px-8 py-3 border border-[#8B7355] rounded-lg text-[#F5F0E8] hover:bg-[rgba(139,115,85,0.15)] transition-all duration-200 text-lg"
              >
                {currentNode.buttonText || '继续'}
              </button>
            </div>
          )}

          {/* 命名节点（理论上不会到这里，因为命名在单独分支） */}
          {currentNode.type === 'naming' && (
            <NameInput onSubmit={handleNameSubmit} />
          )}

          {/* 属性暗示浮层 */}
          {showAttributeHint && (
            <AttributeHint text={lastHintText} />
          )}
        </div>
      </div>

      {/* 右上角属性快捷显示 + 成就按钮 */}
      {!showAttributePanel && (
        <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2">
          <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-[#F5F0E8]/80 space-y-1">
            {(['心性', '定力', '智慧'] as const).map(attr => (
              <div key={attr} className="flex items-center gap-2">
                <span className="w-8">{attr}</span>
                <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400/80 rounded-full transition-all duration-500"
                    style={{ width: `${state.coreAttributes[attr]}%` }}
                  />
                </div>
                <span className="w-6 text-right">{state.coreAttributes[attr]}</span>
              </div>
            ))}
          </div>
          {/* 成就按钮 - 第二年起显示 */}
          {game.playCount >= 1 && (
            <button
              onClick={() => setShowAchievements(true)}
              className="bg-black/40 backdrop-blur-sm rounded-lg px-2.5 py-1 text-[10px] text-[#F5F0E8]/50 hover:text-[#F5F0E8]/80 hover:bg-black/50 transition-all duration-200 border border-[#8B7355]/15"
              style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}
            >
              成就
            </button>
          )}
        </div>
      )}

      {/* 成就浮层 */}
      {showAchievements && (
        <AchievementOverlay
          accumulatedAchievements={game.accumulatedAchievements}
          playCount={game.playCount}
          onClose={() => setShowAchievements(false)}
        />
      )}
    </div>
  );
}
