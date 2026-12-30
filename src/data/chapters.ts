// 《石家小院 Demo》章节内容
// 4季主线 + 5活动×4季变体

import type { GameNode, MainLineChapter, ActivityChapter, Season, Activity, FellowStudent, AttributeChange, CharacterId } from '@/types/game';

// ============ 辅助函数 ============

/** 创建主线章节节点 */
function createMainLineNodes(params: {
  sceneNarrative: string[];
  storyText: string[];
  firstQuestion: { prompt: string; options: { text: string; effects: AttributeChange[]; transition: string }[] };
  secondQuestion: { prompt: string; options: { text: string; effects: AttributeChange[] }[] };
  closing: string[];
}): GameNode[] {
  const nodes: GameNode[] = [];

  // 场景叙事（老师在场）
  for (const text of params.sceneNarrative) {
    nodes.push({ type: 'narrative', text, character: 'teacher' });
  }

  // 老师讲故事
  for (const text of params.storyText) {
    nodes.push({ type: 'dialogue', speaker: 'teacher', speakerName: '老师', text });
  }

  // 第一问
  nodes.push({ type: 'narrative', text: '老师看着你，等你回话。', character: 'teacher' });
  nodes.push({
    type: 'choice',
    prompt: params.firstQuestion.prompt,
    options: params.firstQuestion.options.map((opt, i) => ({
      id: `q1_${i + 1}`,
      text: opt.text,
      effects: opt.effects,
      nextNodeIndex: nodes.length + params.firstQuestion.options.length + 1 + i, // 跳到对应过渡
    })),
  });

  // 第一问过渡（3个分支各自的过渡文字，显示玩家）
  const transitionBase = nodes.length + params.firstQuestion.options.length + 1;
  for (const opt of params.firstQuestion.options) {
    nodes.push({ type: 'narrative', text: opt.transition, character: 'player' });
  }

  // 第二问
  nodes.push({
    type: 'choice',
    prompt: params.secondQuestion.prompt,
    options: params.secondQuestion.options.map((opt, i) => ({
      id: `q2_${i + 1}`,
      text: opt.text,
      effects: opt.effects,
    })),
  });

  // 收尾（老师在场）
  for (const text of params.closing) {
    nodes.push({ type: 'narrative', text, character: 'teacher' });
  }

  return nodes;
}

// ============ 春·主线：哑巴卖汤团 ============

export const SPRING_MAIN: MainLineChapter = {
  season: 'spring',
  title: '哑巴卖汤团',
  subtitle: '名相不是实，实修才能真知',
  nodes: createMainLineNodes({
    sceneNarrative: [
      '春寒未尽，院里腊梅刚谢。老师坐廊下喝茶，见你过来，招手让你坐。',
      '坐下没多久，老师开口了：',
    ],
    storyText: [
      '\u201C陆老当年讲过一个故事，你听不听？\u201D',
      '\u201C从前有个卖汤团的哑巴，每天在路边摆担子，八个汤团，四角钱。买的人来了，他不说话，手势比划：先比四，再指碗，再比八。来熟了的人，一看就懂。\u201D',
      '\u201C有天哑巴没来，一个娃儿站他原来的地方，比一样的手势。见过哑巴的人看懂了；没见过的人，咋猜都猜不着。\u201D',
      '\u201C陆老说，学这个东西就是这个道理。担子在，手势才有意思。担子不在了，你再聪明，也只是在那儿猜。\u201D',
    ],
    firstQuestion: {
      prompt: '',
      options: [
        {
          text: '想到了自己——平时学啥都要先搞懂再下手',
          effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }],
          transition: '老师嗯了一声，\u201C晓得自己的问题在哪里，要得。\u201D',
        },
        {
          text: '还没从故事里出来，脑子里还是那个哑巴和那个娃儿',
          effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }],
          transition: '老师没说什么，就那么看着你，等了一会儿才接着问。',
        },
        {
          text: '想问老师：那个\u201C担子\u201D究竟是什么',
          effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }],
          transition: '老师微微一笑，\u201C这娃儿，问得还挺准。陆老说，\u2018担子\u2019就是老师在不在，气在不在。\u201D',
        },
      ],
    },
    secondQuestion: {
      prompt: '',
      options: [
        { text: '少想一点，先做了再说', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }] },
        { text: '踏踏实实练，急不来', effects: [{ attribute: '定力', delta: 3 }, { attribute: '参悟', delta: 2 }] },
        { text: '把心里那个\u201C搞不懂就不做\u201D的劲先参一参', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '机缘', delta: 2 }] },
      ],
    },
    closing: [
      '老师起身，拍了拍你肩膀，\u201C走嘛，去喝茶。\u201D',
      '春天嘛，慢慢来。',
    ],
  }),
};

// ============ 夏·主线：拈花微笑 ============

export const SUMMER_MAIN: MainLineChapter = {
  season: 'summer',
  title: '拈花微笑',
  subtitle: '直解心意，不执名相，教外别传',
  nodes: createMainLineNodes({
    sceneNarrative: [
      '暑气渐浓。午后，老师在竹荫下打盹。你以为他睡着了，轻手轻脚走过，他睁眼了，摆手让你坐。',
      '两人就这么坐着，一大一小，什么都没说。',
      '过了一阵，老师拿起旁边一片落地的竹叶，端详了一会儿，递给你。',
      '你接过来，不知道该说什么。',
      '老师看着你，眼神里有点东西，你说不清是什么。',
      '然后老师开口了：',
    ],
    storyText: [
      '\u201C陆老讲过一个故事——佛祖涅槃之前，拿了枝花，对着弟子们微微一笑，什么都没说。所有人都看懵了，就一个人，迦叶，回了一个笑。佛祖当场把法传给了他。\u201D',
      '\u201C你晓不晓得，迦叶那一笑，笑的是啥子？\u201D',
    ],
    firstQuestion: {
      prompt: '',
      options: [
        {
          text: '他感受到了什么，但不是从\u201C花\u201D和\u201C笑\u201D上感受到的',
          effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }],
          transition: '老师点点头，\u201C对，他没在花上。\u201D',
        },
        {
          text: '他定住了，没被花带走，也没被笑带走',
          effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }],
          transition: '老师停了一下，\u201C能站住，就是功夫。\u201D',
        },
        {
          text: '他看穿了——佛祖不是在考他们，是在问他们',
          effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }],
          transition: '老师嘴角动了动，\u201C问和考，有时是一回事。\u201D',
        },
      ],
    },
    secondQuestion: {
      prompt: '',
      options: [
        { text: '就接着，不想太多', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }] },
        { text: '接了，认真感受一下手里的东西', effects: [{ attribute: '定力', delta: 3 }, { attribute: '参悟', delta: 2 }] },
        { text: '接了，一直等——等看他想传的是什么', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '机缘', delta: 2 }] },
      ],
    },
    closing: [
      '老师从你手里把那片竹叶拿走，顺手扔到地上。竹叶落了，什么都没留下。',
      '老师站起来，\u201C走嘛，进屋凉快一下。\u201D',
      '夏天的事，不能想太久。',
    ],
  }),
};

// ============ 秋·主线：晏婴与比喻 ============

export const AUTUMN_MAIN: MainLineChapter = {
  season: 'autumn',
  title: '晏婴与比喻',
  subtitle: '名相是工具，不是目的；不为名所困',
  nodes: createMainLineNodes({
    sceneNarrative: [
      '秋意渐浓，院里银杏叶黄了半树。老师叫你过来，说有个故事想讲给你听。',
    ],
    storyText: [
      '\u201C陆老讲过一个故事，古代有个大夫叫晏婴，人矮，但极能说话，特别会打比方，齐公很喜欢他。\u201D',
      '\u201C有人不服气，跑去跟齐公说：晏婴全靠打比方说话，你不让他打比方，他啥都说不了。\u201D',
      '\u201C齐公一想，好像是这么回事，就传令：从今天起，晏婴说话不准用比方。晏婴领命了。\u201D',
      '\u201C没几天，晏婴上朝，对齐公说：臣在外面看见一样东西，要禀报大王。齐公问：是啥，快说。晏婴说：说不清楚。齐公说：它像什么你比划一下嘛。晏婴说：您不让我打比方，我要是说它像啥，那不是违令了？\u201D',
      '\u201C齐公一想，没有比方，啥也说不清楚，只好收回命令。\u201D',
      '\u201C陆老说，气功里的那些术语，也是比方。比方不是东西本身，别把比方当东西。\u201D',
    ],
    firstQuestion: {
      prompt: '',
      options: [
        {
          text: '有点好笑——齐公本来想赢，反而把自己搞住了',
          effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }],
          transition: '老师笑了，\u201C就是这个理。\u201D',
        },
        {
          text: '那平时那些听不懂的词，原来都是\u201C比方\u201D？',
          effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }],
          transition: '老师点头，\u201C是的，术语是指路牌，不是目的地。\u201D',
        },
        {
          text: '有点绕——那如果比方不算数，我们用什么来交流？',
          effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }],
          transition: '老师没有马上答，想了一下，\u201C先用，但不执。\u201D',
        },
      ],
    },
    secondQuestion: {
      prompt: '',
      options: [
        { text: '先不管这个词，把事情做了再说', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }] },
        { text: '做着做着，等那个词有一天自己对上了', effects: [{ attribute: '定力', delta: 3 }, { attribute: '参悟', delta: 2 }] },
        { text: '把这个词留着，当成一个没解完的题，时不时想一下', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '机缘', delta: 2 }] },
      ],
    },
    closing: [
      '老师起身，秋风过来，院里叶子落了几片。',
      '\u201C走嘛，晚饭快好了。\u201D',
      '有些话，讲完了就够了。',
    ],
  }),
};

// ============ 冬·主线：漏气的气功师 ============

export const WINTER_MAIN: MainLineChapter = {
  season: 'winter',
  title: '漏气的气功师',
  subtitle: '无为自然，放下执着；求之不得，不求自得',
  nodes: createMainLineNodes({
    sceneNarrative: [
      '冬至快到了，院里只剩光秃秃的枝丫。老师和你面对面坐在屋里，炉子烧着，暖和。',
    ],
    storyText: [
      '\u201C陆老当年有个病案，我给你讲一下。\u201D',
      '\u201C有个练了七八年气功的人，有人看他不顺眼，见面就说：哎呀你咋搞的，屁股在漏气哦。\u201D',
      '\u201C那人一慌，意念就跑到那个地方去了。意念一去，气就往那里走，走了就漏，真的漏了。他四处找人帮他堵，没用，最后来了文始派。\u201D',
      '\u201C文始派的医生一看，是真的在漏。\u201D',
      '\u201C你晓不晓得，医生是咋治的？\u201D',
      '\u201C医生说：你这是在排病气，排完就不漏了。那人一听，哦，排病气，那好事嘛，就不管了。一个月后，漏气真的停了。\u201D',
      '\u201C那时候医生才告诉他实情：你当初被那句话搞住了，意念跑那里，气就跑那里，你不管它，它就好了。\u201D',
      '\u201C陆老说，求之不得，不求自得。\u201D',
    ],
    firstQuestion: {
      prompt: '',
      options: [
        {
          text: '执着本身就是问题所在',
          effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }],
          transition: '老师点头，\u201C要得，说到根子上了。\u201D',
        },
        {
          text: '想得太多，事情反而越来越乱',
          effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }],
          transition: '老师说，\u201C嗯，脑壳里装太多，身子就不通了。\u201D',
        },
        {
          text: '那个医生厉害——知道直接讲没用，所以换了个说法',
          effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }],
          transition: '老师笑了笑，\u201C说法是筏子，过了河要放下。\u201D',
        },
      ],
    },
    secondQuestion: {
      prompt: '',
      options: [
        { text: '做到一半，忍不住问自己：这样对不对', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }] },
        { text: '想放下，但总觉得就差一步，不舍得放', effects: [{ attribute: '定力', delta: 3 }, { attribute: '参悟', delta: 2 }] },
        { text: '不知道什么时候该管，什么时候该不管', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '机缘', delta: 2 }] },
      ],
    },
    closing: [
      '老师往炉子里拨了两下火，\u201C今年就快过了。\u201D',
      '\u201C不急，慢慢来。\u201D',
      '窗外，冬至的雪不知什么时候开始落了。',
    ],
  }),
};

// ============ 所有主线章节 ============

export const MAIN_LINE_CHAPTERS: Record<Season, MainLineChapter> = {
  spring: SPRING_MAIN,
  summer: SUMMER_MAIN,
  autumn: AUTUMN_MAIN,
  winter: WINTER_MAIN,
};

// ============ 自由活动章节 ============

function createActivityChapter(params: {
  activity: Activity;
  season: Season;
  narrative: string;
  options: { id: string; text: string; hint: string; effects: AttributeChange[] }[];
  fellowStudent?: FellowStudent;
  fellowIntro?: string;
  speaker?: CharacterId | 'dynamic';
}): ActivityChapter {
  return {
    activity: params.activity,
    season: params.season,
    fellowStudent: params.fellowStudent,
    narrative: params.narrative,
    options: params.options,
    speaker: params.speaker,
  };
}

// ---- 摆龙门阵 ----

const LONGMENZHEN: Record<Season, ActivityChapter> = {
  spring: createActivityChapter({
    activity: '摆龙门阵',
    season: 'spring',
    speaker: 'teacher',
    narrative: '立春前后，老师难得起了兴致，把茶端到廊下，冲你摆摆手，意思是过来一起坐。院子里腊梅刚谢，空气里还有点淡香。\n\n今天想怎么过这一段？',
    options: [
      { id: 'lmz_spring_a', text: '安静听老师讲门中的旧事', hint: '心里亮堂了一丢丢', effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_spring_b', text: '趁机追问老师话里还没说透的地方', hint: '看东西多了一面', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_spring_c', text: '厚着脸求老师写一幅字留给自己', hint: '不知咋的就走运了', effects: [{ attribute: '定力', delta: 2 }, { attribute: '福缘', delta: 3 }, { attribute: '参悟', delta: 1 }] },
    ],
  }),
  summer: createActivityChapter({
    activity: '摆龙门阵',
    season: 'summer',
    speaker: 'teacher',
    narrative: '暑气重，老师靠在竹椅上，随意讲了几句，眼看要打起瞌睡来。你在旁边，不知道该不该说话。\n\n你怎么把握这个时机？',
    options: [
      { id: 'lmz_summer_a', text: '不打扰，安静听，讲多少算多少', hint: '心里亮堂了一丢丢', effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_summer_b', text: '趁他清醒，赶紧把想了很久的问题问出来', hint: '看东西多了一面', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_summer_c', text: '找个话头，把老师最近的一幅字讨过来', hint: '不知咋的就走运了', effects: [{ attribute: '定力', delta: 2 }, { attribute: '福缘', delta: 3 }, { attribute: '参悟', delta: 1 }] },
    ],
  }),
  autumn: createActivityChapter({
    activity: '摆龙门阵',
    season: 'autumn',
    speaker: 'teacher',
    narrative: '秋天来访的人多，老师应酬多了，难得有这么一个下午，只有你们两个在院里。柿子树上剩了几颗红的，风一过叶子就掉。\n\n这个机会怎么用？',
    options: [
      { id: 'lmz_autumn_a', text: '就陪着，听他讲什么是什么', hint: '心里亮堂了一丢丢', effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_autumn_b', text: '拿出自己一直想不通的事，请老师分析一下', hint: '看东西多了一面', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_autumn_c', text: '借着气氛好，把心仪已久的一幅字开口要了', hint: '不知咋的就走运了', effects: [{ attribute: '定力', delta: 2 }, { attribute: '福缘', delta: 3 }, { attribute: '参悟', delta: 1 }] },
    ],
  }),
  winter: createActivityChapter({
    activity: '摆龙门阵',
    season: 'winter',
    speaker: 'teacher',
    narrative: '年关将近，老师少见地回忆起了很多老事，说着说着就沉浸进去了。屋里暖，屋外冷，这种氛围难得。\n\n你怎么跟着他走？',
    options: [
      { id: 'lmz_winter_a', text: '随他讲，哪怕一个字也不遗漏', hint: '心里亮堂了一丢丢', effects: [{ attribute: '心性', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_winter_b', text: '他停下来的时候，接一句，看他继续往哪讲', hint: '看东西多了一面', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'lmz_winter_c', text: '等他讲完，把这趟谈话化成一幅字的请求', hint: '不知咋的就走运了', effects: [{ attribute: '定力', delta: 2 }, { attribute: '福缘', delta: 3 }, { attribute: '参悟', delta: 1 }] },
    ],
  }),
};

// ---- 陪师母 ----

const PEISHIMU: Record<Season, ActivityChapter> = {
  spring: createActivityChapter({
    activity: '陪师母',
    speaker: 'shimu',
    season: 'spring',
    narrative: '海棠开了，师母在院里走来走去赏花，见你没事，说了一句：\u201C来嘛，陪我逛一逛。\u201D\n\n你怎么和师母相处这段时光？',
    options: [
      { id: 'psm_spring_a', text: '陪着她走，她说什么就聊什么', hint: '莫名被人对好了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_spring_b', text: '随手帮她浇花、打扫、搬盆', hint: '脚底好像踩实了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_spring_c', text: '问她一些老师不大讲的、关于早年的事', hint: '不是懂了是不较劲了', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 1 }] },
    ],
  }),
  summer: createActivityChapter({
    activity: '陪师母',
    speaker: 'shimu',
    season: 'summer',
    narrative: '午后，师母在厨房忙活，看见你探头，叫你进来帮忙。\u201C来嘛，正好缺个人手。\u201D厨房里热，但有气。\n\n你在厨房里最自然的状态是？',
    options: [
      { id: 'psm_summer_a', text: '和师母聊闲话，厨房里的烟火气挺好', hint: '莫名被人对好了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_summer_b', text: '埋头帮忙，切菜烧水，不偷懒', hint: '脚底好像踩实了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_summer_c', text: '趁着两人说话，把想了很久的困惑讲出来', hint: '不是懂了是不较劲了', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 1 }] },
    ],
  }),
  autumn: createActivityChapter({
    activity: '陪师母',
    speaker: 'shimu',
    season: 'autumn',
    narrative: '师母在整理院子，把夏天攒下来的东西一样样归置，见你来，递给你一把扫帚。\u201C你来得正好，帮我扫一下。\u201D\n\n你怎么把这个下午过好？',
    options: [
      { id: 'psm_autumn_a', text: '一边扫地一边和师母聊，说院子里的花草', hint: '莫名被人对好了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_autumn_b', text: '扫得认真，扫完院子还顺手擦了廊檐', hint: '脚底好像踩实了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_autumn_c', text: '扫着扫着，跟师母聊起老师年轻时的事', hint: '不是懂了是不较劲了', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 1 }] },
    ],
  }),
  winter: createActivityChapter({
    activity: '陪师母',
    speaker: 'shimu',
    season: 'winter',
    narrative: '年前，师母在腌腊肉，院子里飘着咸香味。她看见你，招呼你过来学一学。\u201C这个要会的，以后用得上。\u201D\n\n你跟师母学腌腊肉，心里在想什么？',
    options: [
      { id: 'psm_winter_a', text: '和师母说说话，她讲什么就听什么', hint: '莫名被人对好了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_winter_b', text: '认真跟手学，把每个步骤都记下来', hint: '脚底好像踩实了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '福缘', delta: 2 }] },
      { id: 'psm_winter_c', text: '问她一些关于老师、关于这个院子的旧事', hint: '不是懂了是不较劲了', effects: [{ attribute: '智慧', delta: 3 }, { attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 1 }] },
    ],
  }),
};

// ---- 接待喝茶 ----

const JIEDAIHECHA: Record<Season, ActivityChapter> = {
  spring: createActivityChapter({
    activity: '接待喝茶',
    speaker: 'silhouette',
    season: 'spring',
    narrative: '春天来了几位客人，你泡了一壶"春兰"。这岩茶入水兰香幽幽，客人都说好。你端着茶盘来回应酬，心里既紧张又有些新鲜。\n\n这一晌你最想做的是？',
    options: [
      { id: 'jd_spring_a', text: '认真泡茶，让每一泡都好喝', hint: '手心热了不知为啥', effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'jd_spring_b', text: '留意客人说话，听听外面的事', hint: '歪打正着了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
      { id: 'jd_spring_c', text: '就安静陪着，不抢话，不多问', hint: '好像没那么燥了', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }, { attribute: '气感', delta: 1 }] },
    ],
  }),
  summer: createActivityChapter({
    activity: '接待喝茶',
    speaker: 'silhouette',
    season: 'summer',
    narrative: '暑天客少，来了一位老茶人，点名要尝这里的岩茶"山中一夜雨"。你负责全程招待，对方懂茶，你知道。\n\n面对内行客人，你怎么处理？',
    options: [
      { id: 'jd_summer_a', text: '尽全力泡好，让他挑不出毛病', hint: '手心热了不知为啥', effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'jd_summer_b', text: '多听他讲茶，他懂的比你多', hint: '歪打正着了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
      { id: 'jd_summer_c', text: '不慌，就正常来，喝茶本来就是这样', hint: '好像没那么燥了', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }, { attribute: '气感', delta: 1 }] },
    ],
  }),
  autumn: createActivityChapter({
    activity: '接待喝茶',
    speaker: 'silhouette',
    season: 'autumn',
    narrative: '秋凉了，来了几位外地访客。你泡了一壶"晚来风露凉"，名儿应景。茶汤入喉温厚，客人们眼神里有真诚也有探究。\n\n你怎么回应他们的好奇？',
    options: [
      { id: 'jd_autumn_a', text: '先把茶泡好，让茶说话', hint: '手心热了不知为啥', effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'jd_autumn_b', text: '挑几件亲历的事讲给他们听', hint: '歪打正着了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
      { id: 'jd_autumn_c', text: '安静陪着，讲不完的让老师来讲', hint: '好像没那么燥了', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }, { attribute: '气感', delta: 1 }] },
    ],
  }),
  winter: createActivityChapter({
    activity: '接待喝茶',
    speaker: 'silhouette',
    season: 'winter',
    narrative: '年底，来了一位老朋友。你泡了一壶"春雪"——冬天喝春雪，反着来才有味。席间两人叙旧，讲了不少异事。你在旁边听着，有时候不确定自己该不该插嘴。\n\n这个下午你最留意的是什么？',
    options: [
      { id: 'jd_winter_a', text: '把茶泡得妥帖，不让这气氛断掉', hint: '手心热了不知为啥', effects: [{ attribute: '定力', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'jd_winter_b', text: '认真听那些异事，记在心里', hint: '歪打正着了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
      { id: 'jd_winter_c', text: '不说话，就坐着，感受这种久违相见的气场', hint: '好像没那么燥了', effects: [{ attribute: '心性', delta: 3 }, { attribute: '福缘', delta: 2 }, { attribute: '气感', delta: 1 }] },
    ],
  }),
};

// ---- 师兄出游 ----

const SHIXIONGCHUYOU: Record<Season, ActivityChapter> = {
  spring: createActivityChapter({
    activity: '师兄出游',
    speaker: 'shixiong',
    season: 'spring',
    narrative: '师兄来了，说今天天气好，拉着老师、师母、你上车，说走就走。车开出去，青城山脚下的路两边全是新绿。\n\n你最想怎么用这一天？',
    options: [
      { id: 'sg_spring_a', text: '跟着师兄，吃当地能吃到的最好吃的东西', hint: '吃着吃着就走运了', effects: [{ attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 4 }, { attribute: '机缘', delta: 1 }] },
      { id: 'sg_spring_b', text: '到山里走走，看看春天的颜色', hint: '站着没想跑', effects: [{ attribute: '定力', delta: 3 }, { attribute: '气感', delta: 3 }, { attribute: '参悟', delta: 1 }] },
      { id: 'sg_spring_c', text: '在车上聊天，听师兄讲他见过的那些人那些事', hint: '莫名其妙赶上了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
  summer: createActivityChapter({
    activity: '师兄出游',
    speaker: 'shixiong',
    season: 'summer',
    narrative: '师兄说他知道一个地方，夏天去了不热，拉着老师、师母去避暑。路上他一句话没说，专心开车，窗外景色越来越安静。\n\n去了以后你怎么过这段时间？',
    options: [
      { id: 'sg_summer_a', text: '找好吃的，这种地方必有藏在巷子里的东西', hint: '吃着吃着就走运了', effects: [{ attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 4 }, { attribute: '机缘', delta: 1 }] },
      { id: 'sg_summer_b', text: '在山间泉水旁待着，什么都不做', hint: '站着没想跑', effects: [{ attribute: '定力', delta: 3 }, { attribute: '气感', delta: 3 }, { attribute: '参悟', delta: 1 }] },
      { id: 'sg_summer_c', text: '和师兄聊，问他这些年经历的事', hint: '莫名其妙赶上了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
  autumn: createActivityChapter({
    activity: '师兄出游',
    speaker: 'shixiong',
    season: 'autumn',
    narrative: '师兄说附近有个柿子园，去摘柿子。你也跟着去了，园子里一棵棵树，挂得满满当当。\n\n在柿子园里你会做什么？',
    options: [
      { id: 'sg_autumn_a', text: '摘完柿子找地方吃，能吃多少吃多少', hint: '吃着吃着就走运了', effects: [{ attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 4 }, { attribute: '机缘', delta: 1 }] },
      { id: 'sg_autumn_b', text: '爬上爬下，看秋天的山，比柿子更好看', hint: '站着没想跑', effects: [{ attribute: '定力', delta: 3 }, { attribute: '气感', delta: 3 }, { attribute: '参悟', delta: 1 }] },
      { id: 'sg_autumn_c', text: '问师兄：这辈子跑了那么多地方，最难忘的是哪里', hint: '莫名其妙赶上了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
  winter: createActivityChapter({
    activity: '师兄出游',
    speaker: 'shixiong',
    season: 'winter',
    narrative: '师兄说他要去看望一个老朋友，带上你一起。路要走很远，天灰灰的，车窗上有点雾气。\n\n这趟车程，你最想用来做什么？',
    options: [
      { id: 'sg_winter_a', text: '靠着窗打个盹，到了再说，路上找好吃的', hint: '吃着吃着就走运了', effects: [{ attribute: '心性', delta: 2 }, { attribute: '福缘', delta: 4 }, { attribute: '机缘', delta: 1 }] },
      { id: 'sg_winter_b', text: '看窗外的冬天，看平原、看山、看远', hint: '站着没想跑', effects: [{ attribute: '定力', delta: 3 }, { attribute: '气感', delta: 3 }, { attribute: '参悟', delta: 1 }] },
      { id: 'sg_winter_c', text: '和师兄说话，听他讲那个老朋友的故事', hint: '莫名其妙赶上了', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
};

// ---- 同门机缘 ----

const TONGMEN: Record<Season, ActivityChapter> = {
  spring: createActivityChapter({
    activity: '同门机缘',
    speaker: 'dynamic',
    season: 'spring',
    fellowStudent: '师姐',
    narrative: '傍晚，你在院子里坐着发呆，师姐不知什么时候坐到你旁边来了。\n\n两个人沉默了一会儿，她忽然问：你相信老师吗？\n\n你没反应过来，她又补了一句：不是问你信不信他说的话——是问你，信不信他这个人。\n\n她看着远处的山，像是自己在想这件事。\n\n你怎么回答？',
    options: [
      { id: 'tm_spring_a', text: '信，老师说出来的话和他做的事，是一样的', hint: '开窍了又说不出来', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'tm_spring_b', text: '还没想好，但愿意跟着他走一段看看', hint: '比昨天能扛了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'tm_spring_c', text: '这个问题我想过很久，信一个人到底意味着什么', hint: '不知咋的从容了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
  summer: createActivityChapter({
    activity: '同门机缘',
    speaker: 'dynamic',
    season: 'summer',
    fellowStudent: '师姐',
    narrative: '夏夜闷热，你和师姐坐在廊下乘凉。她摇着蒲扇，忽然没头没脑地说了一句：\n\n你信不信道法？\n\n你愣了一下。她接着说：不是信不信有神仙那种——是信不信这世间有道理可循，有规律可依。信不信人可以借由某种东西，看清自己的位置。\n\n她摇了两下扇子，又说：我以前不信，后来慢慢觉得，也许不是信不信的问题，是愿不愿意的问题。\n\n你怎么想？',
    options: [
      { id: 'tm_summer_a', text: '我信，因为我在这院子里确实感受到了一些东西', hint: '开窍了又说不出来', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'tm_summer_b', text: '我不确定，但我觉得不一定要先信才能去走', hint: '比昨天能扛了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'tm_summer_c', text: '你说的\u201C愿不愿意\u201D，是什么意思', hint: '不知咋的从容了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
  autumn: createActivityChapter({
    activity: '同门机缘',
    speaker: 'dynamic',
    season: 'autumn',
    fellowStudent: '师兄',
    narrative: '秋夜，月亮出来了。你从廊下走过，师兄坐在院里，抬头看了你一眼，摆手让你坐下。\n\n两个人对着月亮坐了一会儿。他忽然开口，语气很轻：\n\n你信你自己吗？\n\n你还没接话，他又说：不是问你有没有信心——是问你，信不信自己心里那个声音。别人说的你都听了，老师说的你也记了，可到了事上，你听谁的？\n\n他没有看你，继续看着月亮。\n\n你怎么回答？',
    options: [
      { id: 'tm_autumn_a', text: '有时候听得见，有时候听不见——正在学怎么分辨', hint: '开窍了又说不出来', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'tm_autumn_b', text: '我信，虽然经常犯错，但那就是我', hint: '比昨天能扛了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'tm_autumn_c', text: '你问这个，是因为你自己也不确定吗', hint: '不知咋的从容了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
  winter: createActivityChapter({
    activity: '同门机缘',
    speaker: 'dynamic',
    season: 'winter',
    fellowStudent: '师兄',
    narrative: '年底，师兄坐在炉子旁，见你进来，拍了拍旁边的位置让你坐。\n\n炉火暖烘烘的，两个人有一搭没一搭聊着这一年的事。聊着聊着，他忽然停了一下，说：\n\n你觉得这一切——这个小院，这些山，你坐在这儿——是真的吗？\n\n你看着他，他笑了一下：不是跟你开玩笑。我是说，你怎么知道你现在不是在做梦？你怎么知道这些不是一场梦里的梦？\n\n他把火钳拨了拨，火星子飞起来，又说：也许不需要知道，也许只需要认真过。\n\n你怎么想？',
    options: [
      { id: 'tm_winter_a', text: '也许真和假不是重点，重点是我在这里经历了这些', hint: '开窍了又说不出来', effects: [{ attribute: '智慧', delta: 4 }, { attribute: '气感', delta: 2 }] },
      { id: 'tm_winter_b', text: '不管是不是梦，我愿意把它当真的来过', hint: '比昨天能扛了', effects: [{ attribute: '定力', delta: 4 }, { attribute: '参悟', delta: 2 }] },
      { id: 'tm_winter_c', text: '你说的\u201C梦里的梦\u201D，是不是和庄子的那个有关', hint: '不知咋的从容了', effects: [{ attribute: '心性', delta: 4 }, { attribute: '机缘', delta: 2 }] },
    ],
  }),
};

// ============ 所有活动数据 ============

export const ACTIVITY_CHAPTERS: Record<Activity, Record<Season, ActivityChapter>> = {
  '摆龙门阵': LONGMENZHEN,
  '陪师母': PEISHIMU,
  '接待喝茶': JIEDAIHECHA,
  '师兄出游': SHIXIONGCHUYOU,
  '同门机缘': TONGMEN,
};

// ============ 结局仪式节点 ============

export const ENDING_CEREMONY_NODES: GameNode[] = [
  {
    type: 'narrative',
    text: '冬至这天，石家小院比平时热闹得多。',
  },
  {
    type: 'narrative',
    text: '院门从早上就开着，一辆又一辆车停在院外。认识的不认识的，都来了。老师和师母坐在堂屋里，围着一圈人，聊的是今年发生的事——谁家的孩子上学了，谁去了哪里，谁这一年经历了什么。笑声不时从屋里传出来，飘满整个院子。',
    character: 'teacher',
  },
  {
    type: 'narrative',
    text: '天黑下来，院子里亮了灯。',
  },
  {
    type: 'narrative',
    text: '吃罢晚饭，人都聚到正堂来了。大家挨个上前，给老师磕头拜寿。磕完头，师母把蛋糕端了出来，蜡烛点着，院子里一起唱了生日歌——歌声七零八落，老师笑着摇头，大家也跟着笑。',
    character: 'teacher',
  },
  {
    type: 'narrative',
    text: '蛋糕切开，每人一块，热闹继续。',
  },
  {
    type: 'transition',
    text: '',
    buttonText: '继续',
  },
];
