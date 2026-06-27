export const SITE_NAME = "漫格";

export const comicStyles = [
  {
    key: "healing",
    name: "治愈绘本",
    description: "柔和水彩与温暖光线",
    color: "#F8B95A",
    prompt: "温暖治愈系绘本，细腻水彩肌理，柔和自然光，人物表情生动",
  },
  {
    key: "anime",
    name: "日系动漫",
    description: "清爽线条与电影感分镜",
    color: "#89A7FF",
    prompt: "日系动画电影风格，清晰线稿，明快赛璐璐上色，电影感构图",
  },
  {
    key: "ink",
    name: "东方水墨",
    description: "留白、墨韵与东方意境",
    color: "#8CA58C",
    prompt: "现代东方水墨漫画，克制留白，墨色层次丰富，诗意氛围",
  },
  {
    key: "retro",
    name: "复古美漫",
    description: "高对比网点与戏剧张力",
    color: "#F06A5B",
    prompt: "复古美式漫画，粗黑轮廓，半调网点，高对比色彩，戏剧性镜头",
  },
  {
    key: "clay",
    name: "黏土定格",
    description: "可爱立体与手作质感",
    color: "#C09BEF",
    prompt: "精致黏土定格动画风格，手作纹理，微缩场景，柔和棚拍光线",
  },
];

export const plans = [
  {
    id: "monthly",
    name: "月度会员",
    price: 29,
    unit: "月",
    description: "适合持续创作",
    features: ["每次最多 5000 字", "每天 10 次生成", "全部漫画风格", "高清无水印下载"],
    featured: true,
  },
  {
    id: "yearly",
    name: "年度会员",
    price: 199,
    unit: "年",
    description: "平均每天不到 6 毛",
    features: ["包含月度会员全部权益", "每天 15 次生成", "优先生成队列", "年度限定风格"],
    featured: false,
  },
];

export const creditPacks = [
  { id: "credit-10", credits: 10, price: 12 },
  { id: "credit-30", credits: 30, price: 30 },
  { id: "credit-100", credits: 100, price: 88 },
];

export const demoCases = [
  {
    id: "case-1",
    title: "凌晨四点的图书馆",
    style: "治愈绘本",
    styleKey: "healing",
    image: "/cases/dream-library.png",
    prompt: "女孩在深夜图书馆遇见一只会发光的鲸鱼，书页变成了星空。",
  },
  {
    id: "case-2",
    title: "最后一班太空地铁",
    style: "日系动漫",
    styleKey: "anime",
    image: "/cases/space-train.png",
    prompt: "少年赶上最后一班穿越星海的地铁，在车窗外看见故乡。",
  },
  {
    id: "case-3",
    title: "山神的雨伞",
    style: "东方水墨",
    styleKey: "ink",
    image: "/cases/rain-mountain.png",
    prompt: "小书生在山雨中借伞给陌生老人，第二天满山开满白花。",
  },
];

export const defaultFallbackPrompt =
  "将用户文本改编为连贯的视觉故事。保持角色外貌、服饰和场景连续；每幅图只表达一个明确动作；不添加文字、标识或水印。";
