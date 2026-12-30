// 《石家小院 Demo》游戏配置

import type {
  Season,
  SeasonInfo,
  Activity,
  GameAttribute,
  Inscription,
  Achievement,
  CoreAttribute,
  FellowStudent,
} from '@/types/game';

// ============ 四季配置 ============

export const SEASONS: SeasonInfo[] = [
  {
    id: 'spring',
    name: '春',
    transitionText: '东风已来，院里多了几分软意。修行的事，就从这里开始。',
    mainLineTitle: '哑巴卖汤团',
    mainLineSubtitle: '名相不是实，实修才能真知',
  },
  {
    id: 'summer',
    name: '夏',
    transitionText: '日头长了，蝉声也来了。汗里有功夫，不是玩笑话。',
    mainLineTitle: '拈花微笑',
    mainLineSubtitle: '直解心意，不执名相，教外别传',
  },
  {
    id: 'autumn',
    name: '秋',
    transitionText: '天凉了，叶子落的时候比长的时候安静。秋天宜收，修行也一样。',
    mainLineTitle: '晏婴与比喻',
    mainLineSubtitle: '名相是工具，不是目的；不为名所困',
  },
  {
    id: 'winter',
    name: '冬',
    transitionText: '院子里没什么声音了。这种安静，是一年修行积攒下来的。',
    mainLineTitle: '漏气的气功师',
    mainLineSubtitle: '无为自然，放下执着；求之不得，不求自得',
  },
];

export const SEASON_MAP: Record<Season, string> = {
  spring: '/shijia-xiaoyuan/scenes/spring.png',
  summer: '/shijia-xiaoyuan/scenes/summer.png',
  autumn: '/shijia-xiaoyuan/scenes/autumn.png',
  winter: '/shijia-xiaoyuan/scenes/winter.png',
};

// ============ 角色立绘 ============

export const CHARACTER_PORTRAITS: Record<string, string> = {
  teacher: '/shijia-xiaoyuan/portraits/teacher.png',
  shimu: '/shijia-xiaoyuan/portraits/shimu.png',
  shixiong: '/shijia-xiaoyuan/portraits/shixiong.png',
  师姐: '/shijia-xiaoyuan/portraits/shijie.png',
  师兄: '/shijia-xiaoyuan/portraits/shixiong.png',
  player_male: '/shijia-xiaoyuan/portraits/player_male.png',
  player_female: '/shijia-xiaoyuan/portraits/player_female.png',
  silhouette: '/shijia-xiaoyuan/portraits/shixiong.png',
};

export const CHARACTER_NAMES: Record<string, string> = {
  teacher: '老师',
  shimu: '师母',
  shixiong: '师兄',
  师姐: '师姐',
  师兄: '师兄',
};

// ============ 活动配置 ============

export const ACTIVITIES: {
  id: Activity;
  name: string;
  icon: string;
  description: string;
}[] = [
  { id: '摆龙门阵', name: '摆龙门阵', icon: '🍵', description: '听老师讲本门故事、获得墨宝' },
  { id: '陪师母', name: '陪师母', icon: '🌸', description: '赏花、家务' },
  { id: '接待喝茶', name: '接待喝茶', icon: '🫖', description: '提升茶艺、听闻异事' },
  { id: '师兄出游', name: '师兄出游', icon: '🚗', description: '吃好吃的、周边踏青' },
  { id: '同门机缘', name: '同门机缘', icon: '📖', description: '与同门闲聊，聊聊心事与信念' },
];

/** 同门角色与核心属性对应 */
export const FELLOW_STUDENT_MAP: Record<FellowStudent, { name: string; attribute: CoreAttribute; topic: string }> = {
  师姐: { name: '师姐', attribute: '心性', topic: '同门' },
  师兄: { name: '师兄', attribute: '智慧', topic: '同门' },
};

/** 根据核心属性获取对应同门 */
export function getFellowStudentByAttribute(
  attrs: Record<CoreAttribute, number>
): FellowStudent {
  const max = Math.max(attrs.心性, attrs.定力, attrs.智慧);
  if (attrs.智慧 === max) return '师兄';
  return '师姐';
}

// ============ 诗意文字暗示库 ============

export const ATTRIBUTE_HINTS: Record<GameAttribute, string[]> = {
  '心性': [
    '心里亮堂了一丢丢',
    '好像没那么燥了',
    '心空了但挺舒服',
    '话到嘴边懒得说了',
    '不知咋的从容了',
  ],
  '定力': [
    '脚底好像踩实了',
    '站着没想跑',
    '稳了但不知为啥稳',
    '比昨天能扛了',
    '没那么晃了',
  ],
  '智慧': [
    '看东西多了一面',
    '忽然觉得以前想多了',
    '不是懂了是不较劲了',
    '看透又好像没全透',
    '想不通但不纠结了',
  ],
  '参悟': [
    '脑子通了一下',
    '说不清但感觉对了',
    '开窍了又说不出来',
    '懂了又好像没全懂',
  ],
  '福缘': [
    '莫名被人对好了',
    '好像谁在帮你',
    '没求啥但啥都没缺',
    '不知咋的就走运了',
  ],
  '机缘': [
    '歪打正着了',
    '莫名其妙赶上了',
    '不想去但去了还对',
    '错着错着就对了',
  ],
  '气感': [
    '手心热了不知为啥',
    '好像感觉到了啥',
    '说不上来但身体知道',
    '有点玄但不是装的',
  ],
};

/** 随机取一条暗示 */
export function getRandomHint(attribute: GameAttribute): string {
  const hints = ATTRIBUTE_HINTS[attribute];
  return hints[Math.floor(Math.random() * hints.length)];
}

// ============ 19幅题字 ============

export const INSCRIPTIONS: Inscription[] = [
  { id: 1, text: '无住生心', explanation: '一部《金刚经》最关键的修悟内涵就在于此' },
  { id: 2, text: '至诚则道', explanation: '诚到某一极点，就是道' },
  { id: 3, text: '精意原佛', explanation: '起心动念是根本，要怀道心与慈悲' },
  { id: 4, text: '恒求之必得', explanation: '修行要有大愿，坚持下去，终有一天会成功' },
  { id: 5, text: '我心不动，谁能动我', explanation: '我心不乱，谁能乱我' },
  { id: 6, text: '生无所住心', explanation: '明见本来真心，此为明心' },
  { id: 7, text: '见诸相非相', explanation: '人世间听到、见到的，全部是假相，此为见性' },
  { id: 8, text: '烦恼即菩提', explanation: '烦恼说破了也不是烦恼了' },
  { id: 9, text: '行入理入，两腿走路', explanation: '修行与参悟，如同双足，缺一不可' },
  { id: 11, text: '守心不守意', explanation: '心知物而无识，则心中无物' },
  { id: 12, text: '众生不起心，道者毋言法', explanation: '汝若无心，我本无法；汝若生心，我即生法' },
  { id: 13, text: '诸相非相，即见如来', explanation: '离一切诸相，即名诸佛' },
  { id: 14, text: '法本无，因心有', explanation: '求法者，我必默然以对' },
  { id: 15, text: '平常心是道', explanation: '无欲不动之心' },
  { id: 16, text: '道贵自悟，道贵心即', explanation: '觅道万境，道源先竭' },
  { id: 17, text: '无心求心，乃得其心', explanation: '起心求心，反患道身' },
  { id: 18, text: '直心是道场', explanation: '横目正罡纪，直心生性真' },
  { id: 19, text: '道性得通，观滴水穿石', explanation: '禅心悟，感梅雨润田' },
  { id: 20, text: '精诚所致，金石为开', explanation: '治学之道，贵在立诚' },
];

// ============ 18个成就定义 ============

export const ACHIEVEMENT_DEFS: Omit<Achievement, 'unlocked'>[] = [
  // 活动分支触发类（9个）
  { id: 'mobao', name: '墨宝等身', description: '老师写的字开始往你家运，快递单备注"精神食粮若干"，裱画店给你开了专属折扣。', icon: '📜', category: 'activity' },
  { id: 'caihua', name: '采花大盗', description: '你赏过的花比师母还多，浇水次数是零，花们开会讨论要不要把你列入黑名单。', icon: '🌺', category: 'activity' },
  { id: 'jiawu', name: '家务小能手', description: '全院最干净的地方是你扫过的那块。有人建议你去当物业经理，你认真考虑了整整三秒。', icon: '🧹', category: 'activity' },
  { id: 'chafeng', name: '茶逢知己', description: '你没怎么聊茶，但每个客人临走都说这里的茶最好喝——秘诀是有人肯听他们说话。', icon: '🫖', category: 'activity' },
  { id: 'chihuo', name: '吃货修行', description: '师兄研究了一下，发现你记路靠的是哪家好吃，判断能不能再来靠的是那家还开着没。', icon: '🍜', category: 'activity' },
  { id: 'taping', name: '踏破青城', description: '你走过的山路连老师都叹为观止，师母说转世肯定是山羊，师兄说更像驴，你觉得两个都对。', icon: '🥾', category: 'activity' },
  { id: 'haowen', name: '好问童子', description: '你问的问题比师姐回答的还多，师姐说需要先回去预习一下，才敢继续教你。', icon: '❓', category: 'activity' },
  { id: 'junzhan', name: '雨露均沾', description: '五种活动你都沾过了。老师说：心思活泛。师母说：坐不住。师兄说：跟我像。你觉得师兄说得最准。', icon: '🌈', category: 'activity' },
  { id: 'biguan', name: '闭关锁院', description: '师兄来了四次，你四次都没跟。最后一次他什么都没说，在门口留了包零食就走了。', icon: '🏯', category: 'activity' },

  // 特殊条件触发类（1个）
  { id: 'diemeng', name: '蝶梦未醒', description: '三问全选"不知道"。庄子很欣慰，老师皱着眉问："你这是真不知道，还是懒得说？"', icon: '🦋', category: 'special' },

  // 属性阈值触发类（6个）
  { id: 'tieding', name: '铁腚功', description: '你站桩的总时长可以看三场电影，全程没跳片头曲，没刷手机，令人发指。', icon: '🧘', category: 'attribute' },
  { id: 'zhishui', name: '心如止水', description: '你的心跳比院里的古井还稳。老师测了一下，说你血压可以去给中老年健康讲座当活体案例。', icon: '💧', category: 'attribute' },
  { id: 'huigen', name: '慧根深种', description: '老师说的话你不仅听懂了，还听出了他没说的。老师沉默片刻，往旁边挪了挪：「离我远点坐。」', icon: '🌱', category: 'attribute' },
  { id: 'guike', name: '院中贵客', description: '你来时没带啥，走时带走一整条人脉。师兄说你前世大概率开过中介，而且做的不小。', icon: '🌟', category: 'attribute' },
  { id: 'qianwu', name: '一日千悟', description: '你开窍的频率让老师有点担心，特地问你脑袋有没有哪里不舒服，你说没有，他说那就好。', icon: '💡', category: 'attribute' },
  { id: 'tongling', name: '气感通灵', description: '手心热→别人以为发烧。脚底有气→师兄以为踩到了什么。背后有风→师母把窗户关了。', icon: '✨', category: 'attribute' },

  // 里程碑触发类（2个）
  { id: 'kaitou', name: '万事开头', description: '第一年修行完毕。老师说开头不容易，接下来更不容易——但你来了，这已经很了不起了。', icon: '🏔️', category: 'milestone' },
  { id: 'zailai', name: '再来一回', description: '修行没有捷径，但有重来的勇气。另外这次你应该知道，把全部心思放在师兄出游上是不对的。', icon: '🔄', category: 'milestone' },
];

// ============ 修行小结逻辑 ============

export const PRACTICE_SUMMARIES = {
  strength: {
    '心性': '这一年你最难得的是——不管外面怎样心里始终留了一块安静的地方 你可能自己都不知道',
    '定力': '这一年你最扎实的是——你站住了 不是一次两次是一次又一次 功夫不怕慢怕的是站不住 你站住了',
    '智慧': '这一年你最通透的是——你学会了不急着下结论 很多事放一放反而看得更清 这不是聪明是智慧',
  } as Record<CoreAttribute, string>,
  weakness: {
    '心性': '还有一件事不急但要留意——你的心有时跑得比脚快 跑着跑着忘了为什么出发 慢一点不丢人',
    '定力': '还有一件事不急但要留意——你看到了很多想到了很多 但有时候看到和做到之间还差一步 那一步要站住了才能迈',
    '智慧': '还有一件事不急但要留意——你做了很多也扛了很多 但有时候扛着扛着忘了问一句 这是不是该我扛的 想清楚了力气才不白费',
  } as Record<CoreAttribute, string>,
  merged: {
    '心性+定力': '你有感觉也能站住 缺的是让感觉和站桩融在一起',
    '心性+智慧': '你的心和脑都在动 缺的是让它们往一个方向走',
    '定力+智慧': '你能站也能想 缺的是站着的时候不想 想的时候不站着',
  } as Record<string, string>,
};

// ============ 标题画面背景 ============

export const TITLE_BACKGROUND = '/shijia-xiaoyuan/scenes/winter.png';

// ============ 属性阈值（成就用） ============

// ============ 季节数据（GameEngine用） ============

export const SEASON_DATA: Record<Season, { name: string; description: string }> = {
  spring: { name: '春', description: '东风已来，院里多了几分软意。修行的事，就从这里开始。' },
  summer: { name: '夏', description: '日头长了，蝉声也来了。汗里有功夫，不是玩笑话。' },
  autumn: { name: '秋', description: '天凉了，叶子落的时候比长的时候安静。秋天宜收，修行也一样。' },
  winter: { name: '冬', description: '院子里没什么声音了。这种安静，是一年修行积攒下来的。' },
};

export const SEASON_BACKGROUNDS: Record<'春' | '夏' | '秋' | '冬', string> = {
  春: '/shijia-xiaoyuan/scenes/spring.png',
  夏: '/shijia-xiaoyuan/scenes/summer.png',
  秋: '/shijia-xiaoyuan/scenes/autumn.png',
  冬: '/shijia-xiaoyuan/scenes/winter.png',
};

// ============ 活动定义（ActivityChoice用） ============

export const ACTIVITY_DEFINITIONS: { id: Activity; name: string; icon: string; description: string }[] = [
  { id: '摆龙门阵', name: '摆龙门阵', icon: '🍵', description: '听老师讲本门故事、获得墨宝' },
  { id: '陪师母', name: '陪师母', icon: '🌸', description: '赏花、家务' },
  { id: '接待喝茶', name: '接待喝茶', icon: '🫖', description: '提升茶艺、听闻异事' },
  { id: '师兄出游', name: '师兄出游', icon: '🚗', description: '吃好吃的、周边踏青' },
  { id: '同门机缘', name: '同门机缘', icon: '📖', description: '与同门闲聊，聊聊心事与信念' },
];

export const ATTRIBUTE_THRESHOLDS = {
  '定力': 25,
  '心性': 25,
  '智慧': 25,
  '福缘': 18,
  '参悟': 16,
  '气感': 16,
} as Record<string, number>;
