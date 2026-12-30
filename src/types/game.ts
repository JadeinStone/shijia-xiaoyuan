// 《石家小院 Demo》核心类型定义

// ============ 属性系统 ============

/** 三项核心属性（影响结局） */
export type CoreAttribute = '心性' | '定力' | '智慧';

/** 四项隐藏属性（成就结算用） */
export type HiddenAttribute = '参悟' | '福缘' | '机缘' | '气感';

/** 所有属性联合 */
export type GameAttribute = CoreAttribute | HiddenAttribute;

/** 属性变化 */
export interface AttributeChange {
  attribute: GameAttribute;
  delta: number;
}

/** 核心属性状态 */
export type CoreAttributes = Record<CoreAttribute, number>;

/** 隐藏属性状态 */
export type HiddenAttributes = Record<HiddenAttribute, number>;

// ============ 季节 ============

/** 四季 */
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

/** 季节信息 */
export interface SeasonInfo {
  id: Season;
  name: string;
  transitionText: string; // 季节过场文字
  mainLineTitle: string; // 主线事件标题
  mainLineSubtitle: string; // 理法落位
}

// ============ 角色与立绘 ============

/** 角色标识 */
export type CharacterId =
  | 'teacher'    // 老师
  | 'shimu'      // 师母
  | 'shixiong'     // 师兄
  | '师姐'       // 师姐
  | '师兄'       // 师兄
  | 'player'     // 玩家
  | 'silhouette'; // 通用剪影

/** 角色信息 */
export interface CharacterInfo {
  id: CharacterId;
  name: string;
  portraitPath: string;
}

// ============ 活动系统 ============

/** 五种自由活动 */
export type Activity =
  | '摆龙门阵'
  | '陪师母'
  | '接待喝茶'
  | '师兄出游'
  | '同门机缘';

/** 活动分支选项标识（A/B/C） */
export type ActivityBranch = 'A' | 'B' | 'C';

/** 活动分支选项 */
export interface ActivityOption {
  id: string;
  text: string;
  hint: string; // 诗意暗示文本
  effects: AttributeChange[];
}

/** 同门角色标识 */
export type FellowStudent = '师姐' | '师兄';

/** 活动定义（用于活动选择界面） */
export interface ActivityDefinition {
  id: Activity;
  name: string;
  icon: string;
  description: string;
}

// ============ 剧情节点 ============

/** 节点类型 */
export type NodeType =
  | 'narrative'       // 纯叙事
  | 'dialogue'        // 对话（带说话人）
  | 'choice'          // 选择（主线/活动分支）
  | 'transition'      // 过渡（按钮继续）
  | 'naming'          // 命名输入
  | 'activity_select' // 活动选择（5选2）
  | 'season_card';    // 季节过场卡

/** 叙事节点 */
export interface NarrativeNode {
  type: 'narrative';
  text: string;
  character?: CharacterId;
  season?: Season;
}

/** 对话节点 */
export interface DialogueNode {
  type: 'dialogue';
  speaker: CharacterId;
  speakerName: string;
  text: string;
}

/** 选项 */
export interface ChoiceOption {
  id: string;
  text: string;
  effects: AttributeChange[];
  nextNodeIndex?: number; // 深分支：跳转到指定节点
  hint?: string;
}

/** 选择节点 */
export interface ChoiceNode {
  type: 'choice';
  prompt: string;
  options: ChoiceOption[];
}

/** 过渡节点（按钮继续） */
export interface TransitionNode {
  type: 'transition';
  text: string;
  buttonText: string;
  character?: CharacterId;
}

/** 命名节点 */
export interface NamingNode {
  type: 'naming';
  prompt: string;
}

/** 活动选择节点 */
export interface ActivitySelectNode {
  type: 'activity_select';
  prompt: string;
  season: Season;
}

/** 季节过场卡节点 */
export interface SeasonCardNode {
  type: 'season_card';
  season: Season;
}

/** 所有节点联合类型 */
export type GameNode =
  | NarrativeNode
  | DialogueNode
  | ChoiceNode
  | TransitionNode
  | NamingNode
  | ActivitySelectNode
  | SeasonCardNode;

// ============ 主线章节 ============

/** 主线章节数据（每季1个） */
export interface MainLineChapter {
  season: Season;
  title: string;
  subtitle: string;
  nodes: GameNode[];
}

// ============ 活动章节 ============

/** 活动章节数据（含3选1分支） */
export interface ActivityChapter {
  activity: Activity;
  season: Season;
  speaker?: CharacterId | 'dynamic'; // 主要说话人，用于显示立绘。'dynamic'表示同门机缘，用fellowStudent字段决定
  fellowStudent?: FellowStudent; // 同门机缘专属
  narrative: string; // 场景叙事
  options: ActivityOption[]; // 3选1
}

// ============ 结局系统 ============

/** 题字 */
export interface Inscription {
  id: number;
  text: string;       // 毛笔字内容
  explanation: string; // 老师解释
  attribution?: string; // 落款（如"老师 书"）
}

/** 修行小结 */
export interface PracticeSummary {
  strength: {
    attribute: CoreAttribute;
    text: string;
  };
  weakness: {
    attribute: CoreAttribute;
    text: string;
  };
  merged?: string; // 两项接近时的合并评价
}

/** 成就 */
export interface Achievement {
  id: string;
  name: string;
  description: string; // 趣味描述
  icon: string; // emoji图标
  unlocked: boolean;
  category: 'activity' | 'special' | 'attribute' | 'milestone';
}

/** 结局完整数据 */
export interface EndingData {
  inscription: Inscription;      // 抽到的题字
  summary: PracticeSummary;      // 修行小结
  achievements: Achievement[];   // 成就列表
  eventRecap: string[];          // 动态回顾事件(3条)
}

// ============ 游戏状态 ============

/** 游戏阶段 */
export type GamePhase =
  | 'title'          // 标题画面
  | 'intro'          // 引子
  | 'dream_q1'       // 入梦第一问
  | 'dream_q2'       // 入梦第二问
  | 'dream_q3'       // 入梦第三问
  | 'dream_wake'     // 梦醒
  | 'naming'         // 命名+性别
  | 'apprentice'     // 拜师
  | 'rules'          // 交代功课
  | 'season_card'    // 季节过场卡
  | 'main_line'      // 主线事件进行中
  | 'activity_select' // 活动选择(5选2)
  | 'activity'       // 活动进行中(3选1)
  | 'attribute_summary' // 属性总结
  | 'ending_ceremony' // 结局仪式(院落热闹→晚饭→抽字)
  | 'ending';         // 结局完成页

/** 梦境三问答案（1-4） */
export interface DreamAnswers {
  q1: number;
  q2: number;
  q3: number;
}

/** 玩家信息 */
export interface PlayerInfo {
  name: string;
  gender: 'male' | 'female';
}

/** 已完成的活动记录（用于成就追踪） */
export interface ActivityRecord {
  activity: Activity;
  branch: ActivityBranch;
  season: Season;
}

/** 游戏存档 */
export interface GameSave {
  phase: GamePhase;
  savedPhase?: GamePhase; // 刷新后暂存的原始阶段，用于"继续"功能
  player: PlayerInfo;
  dreamAnswers: DreamAnswers;
  coreAttributes: CoreAttributes;
  hiddenAttributes: HiddenAttributes;
  currentSeasonIndex: number; // 0-3，当前季节索引
  currentNodeIndex: number;
  currentActivity?: Activity;
  currentActivityBranch?: ActivityBranch;
  activitiesThisSeason: Activity[]; // 当季已选活动
  completedActivities: ActivityRecord[]; // 全局已完成活动记录
  completedSeasons: Season[]; // 已完成的季节
  unlockedAchievements: string[]; // 已解锁成就ID
  hasCompleted: boolean; // 是否已通关过
}
