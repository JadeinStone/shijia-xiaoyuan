// 《石家小院 Demo》结局系统
// 抽题字 + 修行小结 + 成就结算

import type {
  CoreAttribute,
  CoreAttributes,
  HiddenAttributes,
  Inscription,
  PracticeSummary,
  Achievement,
  ActivityRecord,
  DreamAnswers,
  GameAttribute,
} from '@/types/game';
import {
  INSCRIPTIONS,
  PRACTICE_SUMMARIES,
  ACHIEVEMENT_DEFS,
  ATTRIBUTE_THRESHOLDS,
} from '@/data/config';

// ============ 抽题字 ============

/** 随机抽一幅题字 */
export function drawInscription(): Inscription {
  const index = Math.floor(Math.random() * INSCRIPTIONS.length);
  return INSCRIPTIONS[index];
}

// ============ 修行小结 ============

/** 根据核心属性生成修行小结 */
export function generatePracticeSummary(attrs: CoreAttributes): PracticeSummary {
  const sorted = (Object.keys(attrs) as CoreAttribute[]).sort(
    (a, b) => attrs[b] - attrs[a]
  );
  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];

  const summary: PracticeSummary = {
    strength: {
      attribute: highest,
      text: PRACTICE_SUMMARIES.strength[highest],
    },
    weakness: {
      attribute: lowest,
      text: PRACTICE_SUMMARIES.weakness[lowest],
    },
  };

  // 检查是否有两项接近（差距≤2）
  const values = sorted.map(k => attrs[k]);
  for (let i = 0; i < values.length - 1; i++) {
    if (Math.abs(values[i] - values[i + 1]) <= 2) {
      const pair = [sorted[i], sorted[i + 1]].sort().join('+');
      const key1 = `${sorted[i]}+${sorted[i + 1]}`;
      const key2 = `${sorted[i + 1]}+${sorted[i]}`;
      const merged = PRACTICE_SUMMARIES.merged[key1] || PRACTICE_SUMMARIES.merged[key2];
      if (merged) {
        summary.merged = merged;
      }
    }
  }

  return summary;
}

// ============ 成就结算 ============

/** 计算已解锁的成就列表 */
export function evaluateAchievements(params: {
  coreAttributes: CoreAttributes;
  hiddenAttributes: HiddenAttributes;
  activityRecords: ActivityRecord[];
  dreamAnswers: DreamAnswers;
  hasCompleted: boolean;
  isReplay: boolean;
}): Achievement[] {
  const { coreAttributes, hiddenAttributes, activityRecords, dreamAnswers, hasCompleted, isReplay } = params;

  const unlockedIds = new Set<string>();

  // ---- 活动分支触发类 ----

  // 墨宝等身：摆龙门阵选C（求字）累计≥2次
  const longmenzhenC = activityRecords.filter(r => r.activity === '摆龙门阵' && r.branch === 'C').length;
  if (longmenzhenC >= 2) unlockedIds.add('mobao');

  // 采花大盗：陪师母选A（赏花）累计≥2次
  const peishimuA = activityRecords.filter(r => r.activity === '陪师母' && r.branch === 'A').length;
  if (peishimuA >= 2) unlockedIds.add('caihua');

  // 家务小能手：陪师母选B（家务）累计≥2次
  const peishimuB = activityRecords.filter(r => r.activity === '陪师母' && r.branch === 'B').length;
  if (peishimuB >= 2) unlockedIds.add('jiawu');

  // 茶逢知己：接待喝茶选B（听客人讲事）累计≥2次
  const jiedaiB = activityRecords.filter(r => r.activity === '接待喝茶' && r.branch === 'B').length;
  if (jiedaiB >= 2) unlockedIds.add('chafeng');

  // 吃货修行：师兄出游选A（吃美食）累计≥2次
  const shixiongA = activityRecords.filter(r => r.activity === '师兄出游' && r.branch === 'A').length;
  if (shixiongA >= 2) unlockedIds.add('chihuo');

  // 踏破青城：师兄出游选B（踏青）累计≥2次
  const shixiongB = activityRecords.filter(r => r.activity === '师兄出游' && r.branch === 'B').length;
  if (shixiongB >= 2) unlockedIds.add('taping');

  // 好问童子：同门机缘选A（请教）累计≥2次
  const tongmenA = activityRecords.filter(r => r.activity === '同门机缘' && r.branch === 'A').length;
  if (tongmenA >= 2) unlockedIds.add('haowen');

  // 雨露均沾：五种自由活动各选过至少1次
  const activityTypes = new Set(activityRecords.map(r => r.activity));
  if (activityTypes.size >= 5) unlockedIds.add('junzhan');

  // 闭关锁院：全程从未选择师兄出游
  if (!activityRecords.some(r => r.activity === '师兄出游')) unlockedIds.add('biguan');

  // ---- 特殊条件触发类 ----

  // 蝶梦未醒：开场三问全选C
  if (dreamAnswers.q1 === 3 && dreamAnswers.q2 === 3 && dreamAnswers.q3 === 3) {
    unlockedIds.add('diemeng');
  }

  // ---- 属性阈值触发类 ----
  const allAttrs: Record<string, number> = { ...coreAttributes, ...hiddenAttributes };
  if (allAttrs['定力'] >= ATTRIBUTE_THRESHOLDS['定力']) unlockedIds.add('tieding');
  if (allAttrs['心性'] >= ATTRIBUTE_THRESHOLDS['心性']) unlockedIds.add('zhishui');
  if (allAttrs['智慧'] >= ATTRIBUTE_THRESHOLDS['智慧']) unlockedIds.add('huigen');
  if (allAttrs['福缘'] >= ATTRIBUTE_THRESHOLDS['福缘']) unlockedIds.add('guike');
  if (allAttrs['参悟'] >= ATTRIBUTE_THRESHOLDS['参悟']) unlockedIds.add('qianwu');
  if (allAttrs['气感'] >= ATTRIBUTE_THRESHOLDS['气感']) unlockedIds.add('tongling');

  // ---- 里程碑触发类 ----
  if (hasCompleted) unlockedIds.add('kaitou');
  if (isReplay) unlockedIds.add('zailai');

  // ---- 生成完整成就列表 ----
  return ACHIEVEMENT_DEFS.map(def => ({
    ...def,
    unlocked: unlockedIds.has(def.id),
  }));
}

// ============ 动态事件回顾 ============

/** 根据活动记录生成3条代表性回顾句 */
export function generateEventRecap(records: ActivityRecord[]): string[] {
  const recaps: { weight: number; text: string }[] = [];

  // 根据活动类型生成回顾
  const hasMainLine = (season: string) => records.some(r => {
    // 主线不在 activityRecords 里，通过季节判断
    return false;
  });

  // 活动回顾模板
  const activityRecaps: Record<string, Record<string, string>> = {
    '摆龙门阵': {
      spring: '老师讲门中旧事那天，廊下的春风还有点凉。',
      summer: '老师打瞌睡的时候你还问了几个问题，他醒来后多说了一句。',
      autumn: '那个下午只有你们两个，柿子树上剩了几颗红的。',
      winter: '年关将近，老师少见地回忆起了很多老事。',
    },
    '陪师母': {
      spring: '海棠开了，师母拉你一起赏花，说了不少你不知道的事。',
      summer: '厨房里热，但师母在的地方总有气。',
      autumn: '你帮师母扫了院子，扫完还顺手擦了廊檐。',
      winter: '跟师母学腌腊肉，那个味道你大概一辈子都忘不了。',
    },
    '接待喝茶': {
      spring: '你端着茶盘应酬了一整天，紧张但也新鲜。',
      summer: '那位老茶人说你的岩茶有功夫，你不知道该不该信。',
      autumn: '几个外地访客问了不少问题，你没全答上但也没慌。',
      winter: '老师的老朋友来了，异事讲了一下午，你一直在听。',
    },
    '师兄出游': {
      spring: '师兄拉你上山那次，青城山脚下全是新绿。',
      summer: '师兄带你去了一个不热的地方，山泉旁你待了很久。',
      autumn: '柿子园里挂得满满当当，你吃了不少也看了不少。',
      winter: '跟师兄去看他老朋友，路很远，但车窗外的冬天很好看。',
    },
    '同门机缘': {
      spring: '师姐教你每天睡前回顾言行，说坚持几个月就不一样了。',
      summer: '师姐教你每天念一遍金刚经。',
      autumn: '师兄对着月亮讲了参悟，说答案会自己蹦出来。',
      winter: '师兄教你熏习，说就像腌咸菜，泡久了自然入味。',
    },
  };

  for (const record of records) {
    const seasonKey = record.season;
    const templates = activityRecaps[record.activity];
    if (templates && templates[seasonKey]) {
      recaps.push({
        weight: records.indexOf(record),
        text: templates[seasonKey],
      });
    }
  }

  // 取前3条（按时间顺序）
  return recaps.slice(0, 3).map(r => r.text);
}
