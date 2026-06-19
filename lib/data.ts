export type Category = {
  id: string;
  name: string;
  description: string;
};

export type Level = {
  id: "beginner" | "intermediate" | "expert";
  name: string;
  description: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  level: Level["id"];
  tags: string[];
  summary: string;
  intro: string;
  fit: string;
  editorialScores: Record<Level["id"], number>;
};

export const categories: Category[] = [
  {
    id: "finance",
    name: "投资理财",
    description: "金钱观、现金流、基金、资产配置、投资框架",
  },
  {
    id: "sociology",
    name: "社会与文化",
    description: "社会结构、群体行为、现代性、公共议题",
  },
  {
    id: "psychology",
    name: "心理与关系",
    description: "认知、情绪、亲密关系、沟通、自我理解",
  },
  {
    id: "business",
    name: "商业与管理",
    description: "组织、战略、沟通、管理工具",
  },
  {
    id: "science",
    name: "科学与技术",
    description: "科学通识、技术趋势、思维方式、跨学科理解",
  },
  {
    id: "self",
    name: "学习与自我管理",
    description: "学习方法、习惯、效率系统、职业发展",
  },
];

export const levels: Level[] = [
  {
    id: "beginner",
    name: "入门",
    description: "适合没有系统背景的人，优先看友好度和基本概念。",
  },
  {
    id: "intermediate",
    name: "进阶",
    description: "适合已经读过几本同类书的人，优先看信息增量。",
  },
  {
    id: "expert",
    name: "深入",
    description: "适合已有系统基础的人，优先看原创性和深度。",
  },
];

export const books: Book[] = [
  {
    id: "rich-dad-poor-dad",
    title: "富爸爸穷爸爸",
    author: "罗伯特·清崎",
    category: "finance",
    level: "beginner",
    tags: ["理财启蒙", "现金流", "资产负债", "故事型"],
    summary: "适合第一次建立资产和负债概念的人；对已有投资基础的读者信息密度偏低。",
    intro:
      "本书通过两个“爸爸”的金钱观对比，讨论收入、资产、负债、现金流和财务选择等主题，围绕个人如何理解金钱和建立财务意识展开。",
    fit: "完全没有理财框架，想先建立基本金钱观的人。",
    editorialScores: { beginner: 8.6, intermediate: 5.7, expert: 3.5 },
  },
  {
    id: "puppy-money",
    title: "小狗钱钱",
    author: "博多·舍费尔",
    category: "finance",
    level: "beginner",
    tags: ["儿童理财", "入门友好", "目标管理", "故事型"],
    summary: "很适合作为理财启蒙；进阶读者主要适合快速翻阅或推荐给新人。",
    intro:
      "本书以童话故事形式展开，通过小女孩和小狗钱钱的经历，讲述储蓄、目标设定、复利、收入分配和行动计划等基础理财概念。",
    fit: "青少年、理财小白，或想用轻松方式建立财务意识的人。",
    editorialScores: { beginner: 8.9, intermediate: 5.4, expert: 3.1 },
  },
  {
    id: "random-walk",
    title: "漫步华尔街",
    author: "伯顿·马尔基尔",
    category: "finance",
    level: "intermediate",
    tags: ["指数投资", "市场有效性", "资产配置", "系统入门"],
    summary: "比畅销理财启蒙书更系统，适合从观念进入投资框架。",
    intro:
      "本书围绕股票市场、投资泡沫、技术分析、基本面分析、市场有效性和长期资产配置展开，介绍个人投资者理解资本市场的主要框架。",
    fit: "已经知道基金、股票等基本概念，想理解长期投资逻辑的人。",
    editorialScores: { beginner: 6.8, intermediate: 8.3, expert: 6.7 },
  },
  {
    id: "crowd",
    title: "乌合之众",
    author: "古斯塔夫·勒庞",
    category: "sociology",
    level: "beginner",
    tags: ["群体心理", "经典文本", "观点尖锐", "需辨析"],
    summary: "适合作为群体心理和社会观察的入口，但需要结合现代研究辨析。",
    intro:
      "本书讨论群体中的个人心理变化、群体意见形成、领袖影响、情绪感染和集体行动等问题，是关于群体心理现象的早期经典文本。",
    fit: "想快速接触群体行为话题的读者。",
    editorialScores: { beginner: 7.7, intermediate: 5.8, expert: 4.2 },
  },
  {
    id: "sapiens",
    title: "人类简史",
    author: "尤瓦尔·赫拉利",
    category: "sociology",
    level: "beginner",
    tags: ["宏大叙事", "通识", "历史社会", "可读性强"],
    summary: "非常适合打开兴趣；进阶读者会更关注论证简化和概念跳跃。",
    intro:
      "本书以宏观叙事方式梳理人类历史，围绕认知革命、农业革命、帝国、宗教、资本主义、科学革命和技术发展等主题展开。",
    fit: "想建立跨学科兴趣和历史社会问题意识的人。",
    editorialScores: { beginner: 8.8, intermediate: 7.0, expert: 5.6 },
  },
  {
    id: "sociological-imagination",
    title: "社会学的想象力",
    author: "C. 赖特·米尔斯",
    category: "sociology",
    level: "intermediate",
    tags: ["社会学入门", "理论意识", "公共议题", "经典"],
    summary: "不是最轻松的入门书，但能帮助读者理解社会学问题意识。",
    intro:
      "本书讨论社会学研究的视角和责任，强调将个人经验、社会结构与历史背景联系起来理解，并批评狭窄的经验主义和抽象理论化倾向。",
    fit: "已经对公共议题有兴趣，想学习社会学思考方式的人。",
    editorialScores: { beginner: 6.2, intermediate: 8.4, expert: 7.3 },
  },
  {
    id: "thinking-fast-slow",
    title: "思考，快与慢",
    author: "丹尼尔·卡尼曼",
    category: "psychology",
    level: "intermediate",
    tags: ["认知偏差", "行为经济学", "信息密度高", "经典"],
    summary: "经典但不算轻松，小白可能觉得慢，进阶读者收获更稳定。",
    intro:
      "本书介绍人类判断与决策中的两套思维系统，讨论启发式、认知偏差、风险判断、损失厌恶和行为经济学相关研究。",
    fit: "想系统理解认知偏差和判断决策的人。",
    editorialScores: { beginner: 6.9, intermediate: 8.8, expert: 7.4 },
  },
  {
    id: "influence",
    title: "影响力",
    author: "罗伯特·西奥迪尼",
    category: "psychology",
    level: "beginner",
    tags: ["说服机制", "社会心理学", "案例清晰", "入门经典"],
    summary: "机制清楚、案例好读，适合心理学和营销交叉入门。",
    intro:
      "本书围绕说服和影响他人行为的常见机制展开，包括互惠、承诺一致、社会认同、喜好、权威和稀缺等原则，并配合案例说明。",
    fit: "想了解社会心理学在商业和日常沟通中如何发挥作用的人。",
    editorialScores: { beginner: 8.5, intermediate: 7.2, expert: 5.8 },
  },
  {
    id: "nonviolent-communication",
    title: "非暴力沟通",
    author: "马歇尔·卢森堡",
    category: "psychology",
    level: "beginner",
    tags: ["沟通", "关系", "实操", "表达需求"],
    summary: "方法简单清楚，关键在练习；对熟悉咨询或沟通训练的人会显得基础。",
    intro:
      "本书提出一种沟通方法，围绕观察、感受、需要和请求四个要素展开，讨论如何表达自身需求、倾听他人并处理冲突。",
    fit: "想改善亲密关系、家庭沟通或团队沟通的人。",
    editorialScores: { beginner: 8.4, intermediate: 6.6, expert: 4.9 },
  },
  {
    id: "principles",
    title: "原则",
    author: "瑞·达利欧",
    category: "business",
    level: "intermediate",
    tags: ["管理", "决策", "组织", "个人原则", "篇幅较长"],
    summary: "对建立个人和组织原则有启发，但需要过滤与自身场景无关的部分。",
    intro:
      "本书分为生活原则和工作原则两部分，作者结合个人经历和桥水基金管理经验，讨论决策、目标、组织文化、反馈和管理机制。",
    fit: "有管理经验或正在建立工作方法论的人。",
    editorialScores: { beginner: 6.4, intermediate: 8.0, expert: 6.5 },
  },
  {
    id: "pyramid-principle",
    title: "金字塔原理",
    author: "芭芭拉·明托",
    category: "business",
    level: "intermediate",
    tags: ["结构化表达", "咨询方法", "写作", "汇报"],
    summary: "适合需要做汇报、写方案和表达复杂观点的人，读起来不算轻松。",
    intro:
      "本书介绍一种结构化思考与表达方法，重点讨论结论先行、上下对应、分类分组和逻辑递进，应用于写作、汇报和问题分析。",
    fit: "需要提高方案、汇报、商业写作质量的人。",
    editorialScores: { beginner: 5.9, intermediate: 8.2, expert: 7.0 },
  },
  {
    id: "brief-history-time",
    title: "时间简史",
    author: "史蒂芬·霍金",
    category: "science",
    level: "intermediate",
    tags: ["宇宙学", "物理科普", "经典", "有门槛"],
    summary: "名气很大，但并非最友好的零基础科普；适合愿意慢读的人。",
    intro:
      "本书介绍现代宇宙学和理论物理中的若干主题，包括宇宙起源、空间与时间、黑洞、时间箭头、量子理论和统一理论等。",
    fit: "对宇宙学有兴趣，愿意接受一定抽象概念的人。",
    editorialScores: { beginner: 5.8, intermediate: 7.7, expert: 6.2 },
  },
  {
    id: "atomic-habits",
    title: "原子习惯",
    author: "詹姆斯·克利尔",
    category: "self",
    level: "beginner",
    tags: ["习惯养成", "行为改变", "实操", "入门友好"],
    summary: "适合第一次系统整理习惯方法的人；进阶读者会觉得框架不复杂。",
    intro:
      "本书讨论习惯形成和行为改变的方法，围绕提示、渴求、反应、奖励等环节，介绍如何通过微小行动和环境设计建立长期习惯。",
    fit: "想建立习惯、改善执行力，且希望有清晰步骤的人。",
    editorialScores: { beginner: 8.4, intermediate: 6.8, expert: 4.8 },
  },
  {
    id: "deliberate-practice",
    title: "刻意练习",
    author: "安德斯·艾利克森",
    category: "self",
    level: "intermediate",
    tags: ["学习方法", "能力提升", "反馈", "长期训练"],
    summary: "适合想理解能力如何被训练出来的人，比普通效率书更强调反馈和训练设计。",
    intro:
      "本书讨论专家表现和能力提升背后的训练机制，重点介绍有明确目标、即时反馈、走出舒适区和长期积累的练习方式。",
    fit: "已经有具体技能目标，想改进练习方法的人。",
    editorialScores: { beginner: 7.0, intermediate: 8.2, expert: 6.7 },
  },
  {
    id: "how-to-read",
    title: "如何阅读一本书",
    author: "莫提默·J. 艾德勒",
    category: "self",
    level: "intermediate",
    tags: ["阅读方法", "学习系统", "经典", "有门槛"],
    summary: "适合想提升深度阅读能力的人；不适合作为轻松阅读技巧小册子。",
    intro:
      "本书系统讨论阅读的不同层次，包括基础阅读、检视阅读、分析阅读和主题阅读，并说明不同类型书籍的阅读方法。",
    fit: "想认真提升阅读、理解和比较能力的人。",
    editorialScores: { beginner: 6.1, intermediate: 8.1, expert: 7.1 },
  },
];
