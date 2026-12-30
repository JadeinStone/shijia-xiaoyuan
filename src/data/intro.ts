// 《石家小院 Demo》开场流程数据
// 引子 → 入梦三问 → 梦醒 → 拜师 → 功课交代

import type { GameNode, AttributeChange } from '@/types/game';

// ============ 引子 ============
export const INTRO_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '石家小院\n▎ 冬至前夜，一梦入门。',
  },
  {
    type: 'narrative',
    text: '你尚未到老师门前，先入了一个庄子的梦。梦里有山、有月、有蝶，也有三个不知从何处来的问题。',
  },
];

// ============ 入梦第一问：你从哪来？ ============
// 属性映射：A→定力+3参悟+1, B→心性+3参悟+1, C→智慧+3机缘+1, D→心性+2智慧+1参悟+1

const dreamQ1Effects: Record<number, AttributeChange[]> = {
  1: [{ attribute: '定力', delta: 3 }, { attribute: '参悟', delta: 1 }],
  2: [{ attribute: '心性', delta: 3 }, { attribute: '参悟', delta: 1 }],
  3: [{ attribute: '智慧', delta: 3 }, { attribute: '机缘', delta: 1 }],
  4: [{ attribute: '心性', delta: 2 }, { attribute: '智慧', delta: 1 }, { attribute: '参悟', delta: 1 }],
};

const dreamQ1Hints: Record<number, string> = {
  1: '从很深处浮上来了',
  2: '面孔很多都不是你',
  3: '不知有时比知更近',
  4: '不安是种子不是病',
};

export const DREAM_Q1_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '远处有人问道——\n你从哪来？',
  },
  {
    type: 'choice',
    prompt: '',
    options: [
      { id: 'q1_1', text: '从一场旧梦里来。', effects: dreamQ1Effects[1], hint: dreamQ1Hints[1] },
      { id: 'q1_2', text: '从许多相里来。', effects: dreamQ1Effects[2], hint: dreamQ1Hints[2] },
      { id: 'q1_3', text: '从一个不知处来。', effects: dreamQ1Effects[3], hint: dreamQ1Hints[3] },
      { id: 'q1_4', text: '从一念不安里来。', effects: dreamQ1Effects[4], hint: dreamQ1Hints[4] },
    ],
  },
];

// ============ 入梦第二问：你是谁？ ============
// A→定力+3气感+1, B→心性+3气感+1, C→智慧+3参悟+1, D→智慧+2心性+1福缘+1

const dreamQ2Effects: Record<number, AttributeChange[]> = {
  1: [{ attribute: '定力', delta: 3 }, { attribute: '气感', delta: 1 }],
  2: [{ attribute: '心性', delta: 3 }, { attribute: '气感', delta: 1 }],
  3: [{ attribute: '智慧', delta: 3 }, { attribute: '参悟', delta: 1 }],
  4: [{ attribute: '智慧', delta: 2 }, { attribute: '心性', delta: 1 }, { attribute: '福缘', delta: 1 }],
};

const dreamQ2Hints: Record<number, string> = {
  1: '比别人先醒了一点点',
  2: '在两种真实间犹豫着',
  3: '答不上来反倒最诚',
  4: '比不找的人多走一步',
};

export const DREAM_Q2_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '风从不知道的地方吹来，蝴蝶停在空中。\n你是谁？',
  },
  {
    type: 'choice',
    prompt: '',
    options: [
      { id: 'q2_1', text: '是梦里那个知道自己在梦的人。', effects: dreamQ2Effects[1], hint: dreamQ2Hints[1] },
      { id: 'q2_2', text: '是人，也是蝶。', effects: dreamQ2Effects[2], hint: dreamQ2Hints[2] },
      { id: 'q2_3', text: '是那个答不上来的人。', effects: dreamQ2Effects[3], hint: dreamQ2Hints[3] },
      { id: 'q2_4', text: '是一个正在找真我的假我。', effects: dreamQ2Effects[4], hint: dreamQ2Hints[4] },
    ],
  },
];

// ============ 入梦第三问：你要去哪？ ============
// A→定力+3福缘+1, B→心性+3福缘+1, C→智慧+3参悟+1, D→智慧+2心性+1机缘+2

const dreamQ3Effects: Record<number, AttributeChange[]> = {
  1: [{ attribute: '定力', delta: 3 }, { attribute: '福缘', delta: 1 }],
  2: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 1 }],
  3: [{ attribute: '智慧', delta: 3 }, { attribute: '参悟', delta: 1 }],
  4: [{ attribute: '智慧', delta: 2 }, { attribute: '心性', delta: 1 }, { attribute: '机缘', delta: 2 }],
};

const dreamQ3Hints: Record<number, string> = {
  1: '选了个不会迷路的方向',
  2: '门开着来了就好',
  3: '追的不是梦是意思',
  4: '乱走居然走对了',
};

export const DREAM_Q3_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '梦将醒未醒，最后一个问题浮上来——\n你要去哪？',
  },
  {
    type: 'choice',
    prompt: '',
    options: [
      { id: 'q3_1', text: '去梦醒的地方。', effects: dreamQ3Effects[1], hint: dreamQ3Hints[1] },
      { id: 'q3_2', text: '去老师门前。', effects: dreamQ3Effects[2], hint: dreamQ3Hints[2] },
      { id: 'q3_3', text: '去把这一梦参完。', effects: dreamQ3Effects[3], hint: dreamQ3Hints[3] },
      { id: 'q3_4', text: '去那个"不知道"里。', effects: dreamQ3Effects[4], hint: dreamQ3Hints[4] },
    ],
  },
];

// ============ 梦醒 ============
export const DREAM_WAKE_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '三问既毕，花影一散。',
  },
  {
    type: 'narrative',
    text: '你睁开眼，天灰灰的，冬天还没走完。梦里的蝶还没散干净，像水渍一样挂在眼角。',
  },
  {
    type: 'narrative',
    text: '我是谁呢？你恍惚之间，低头看见自己手里攥着一样东西——是一份早已准备好的拜师帖。',
  },
  {
    type: 'transition',
    text: '',
    buttonText: '翻开拜师帖',
  },
];

// ============ 拜师 ============
export const APPRENTICE_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '你循着记忆里的路，来到青城山外。石墙围着一方小院，门口的腊梅还开着，空气中有一丝冷香。',
  },
  {
    type: 'narrative',
    text: '院子里有人在扫地，竹帚划过青石板的声音很轻。',
  },
  {
    type: 'narrative',
    text: '老师的声音从堂屋传过来："来了？进来嘛。"',
    character: 'teacher',
  },
  {
    type: 'narrative',
    text: '你走进堂屋，老师坐在八仙桌旁，手里端着一杯茶，热气袅袅。',
    character: 'teacher',
  },
  {
    type: 'dialogue',
    speaker: 'teacher',
    speakerName: '老师',
    text: '{name}，是吧？坐。',
  },
  {
    type: 'dialogue',
    speaker: 'teacher',
    speakerName: '老师',
    text: '来了就是缘分，不用多讲啥子。院子里的规矩少，就一条——用心。做事用心，吃饭用心，站桩也用心，够了。',
  },
  {
    type: 'narrative',
    text: '师母从里屋出来，递给你一杯热茶，笑着看你。',
    character: 'shimu',
  },
  {
    type: 'dialogue',
    speaker: 'shimu',
    speakerName: '师母',
    text: '来嘛，先喝口茶，暖暖。后面的事慢慢来。',
  },
  {
    type: 'narrative',
    text: '你接过茶，茶是上上清凉，暖到心里。这一年的修行，就这样开始了。',
  },
  {
    type: 'transition',
    text: '',
    buttonText: '听老师交代功课',
  },
];

// ============ 功课交代 ============
export const RULES_NODES: GameNode[] = [
  {
    type: 'dialogue',
    speaker: 'teacher',
    speakerName: '老师',
    text: '日常的事不多。每天早上起来站桩，半小时就够。白天帮师母做点事，下午有空就泡茶待客。有事找师兄就跟着跑一趟，同门的师兄师姐也在，不懂就问。',
  },
  {
    type: 'dialogue',
    speaker: 'teacher',
    speakerName: '老师',
    text: '每个季节我会给你讲一段陆老的故事。陆老是我老师，他讲的东西，你听一遍不够，得多想几遍。想不通没关系，先放着，时候到了自然通。',
  },
  {
    type: 'dialogue',
    speaker: 'teacher',
    speakerName: '老师',
    text: '最重要的一条——不要急。修行这个事，不是跑得快就到得了的。你慢慢来，一年不够就两年，两年不够就三年。反正院子在这里，我也在这里。',
  },
  {
    type: 'narrative',
    text: '老师说完，喝了口茶，看着窗外。',
    character: 'teacher',
  },
  {
    type: 'narrative',
    text: '院子里的腊梅还开着，空气中有一丝冷香。春天的脚步，好像不远了。',
  },
  {
    type: 'transition',
    text: '',
    buttonText: '开始修行',
  },
];
