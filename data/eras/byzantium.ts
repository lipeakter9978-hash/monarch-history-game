import type { Era } from "@/types/game";
import { choice as c, event as e } from "./helpers";

export const byzantiumEra: Era = {
  id: "byzantine-crisis",
  name: "拜占庭危机",
  subtitle: "帝都围城",
  years: "公元 717 年",
  region: "世界",
  civilization: "东罗马帝国",
  difficulty: "绝境",
  playstyle: "防御 · 宗教",
  challenges: ["阿拉伯围城", "军区财政", "圣像争议"],
  summary: "阿拉伯舰队封锁君士坦丁堡，新皇的冠冕还没有戴稳。守住城墙只是第一步，你还要决定帝国以怎样的信仰与制度活下去。",
  background: "利奥三世刚刚夺取皇位，倭马亚大军便包围帝都。城中粮食有限，希腊火仍是海上最后的优势，军区将领与教士各自掌握人心。外敌若退，关于税、土地与圣像的争论也不会随之退去。",
  ruler: "皇帝利奥三世",
  motto: "城墙保卫帝国，秩序决定帝国为何值得保卫。",
  image: "/images/eras/byzantium.jpg",
  accent: "#4d6689",
  initialState: {
    economy: 36, military: 66, diplomacy: 44, people: 51, stability: 38,
    culture: 76, ideology: 48, treasury: 31, legitimacy: 46, threat: 91,
  },
  characters: [
    { name: "阿尔塔巴斯多斯", role: "亚美尼亚军区将领", stance: "支持新帝，但珍视军区与圣像传统" },
    { name: "君士坦丁堡牧首", role: "教会领袖", stance: "担忧皇权过度干预教义" },
    { name: "贝萨尔", role: "海军司令", stance: "相信希腊火与海上补给是帝都生命线" },
  ],
  events: [
    e(
      "byz-1", "I · The Siege", "金角湾火光", "海军司令急报",
      "倭马亚舰队封锁博斯普鲁斯，攻城营地从陆墙一直延伸到海岸。海军司令请求主动出击，用希腊火烧毁补给船；守城将领担心珍贵船队一旦损失，帝都将再无退路。",
      "秘密武器能改变一场战斗，却不能替你承担何时使用它的判断。",
      [
        c("a", "今夜全舰突袭敌方补给船", "高风险削弱围城军", { military: 12, threat: -13, treasury: -8, stability: 2 }, "火焰贴着海面冲入敌舰，金角湾亮如白昼。敌军失去大批粮船，帝国也耗掉了多年储存的燃剂。", "byz-2", ["byz-fire-attack"]),
        c("b", "封锁湾口，希腊火只用于近防", "保存舰队，围城持续更久", { military: 7, threat: -6, treasury: -3, people: -3 }, "铁链横过海湾，敌舰不敢靠近。围城没有被打破，城内必须继续与饥饿计算时间。", "byz-2", ["byz-defend-harbor"]),
        c("c", "放小船诱敌入湾，再伏击旗舰", "以战术换资源，结果不确定", { military: 9, threat: -9, diplomacy: -2, treasury: -5 }, "几艘诱敌船在夜色中退却，敌舰追入狭水后陷入火海。战果不大，却让封锁者第一次惧怕每一道潮汐。", "byz-2", ["byz-fire-ambush"]),
      ],
    ),
    e(
      "byz-2", "II · Hunger", "粮仓钟声", "城市总督",
      "冬季提前到来，公共粮仓只够按原配给支撑两月。富商囤积小麦，修道院保存着自己的仓储，军队要求优先供应城墙。面包价格正在每天上涨。",
      "被围困的城市首先争夺的不是荣耀，而是谁有资格活到春天。",
      [
        c("a", "统一征用粮仓，按人口配给", "公平稳定，触犯教会与商人", { people: 12, stability: 8, treasury: -3, diplomacy: -6 }, "面包按户册发放，贵族与士兵排在同一条队伍。怨言很多，却没有一个街区被完全放弃。", "byz-3", ["byz-ration"]),
        c("b", "优先军队和工匠，平民减半", "增强守城，民心受损", { military: 9, treasury: 3, people: -12, stability: -4 }, "城墙上的士兵没有倒下，巷道里却开始出现无人收殓的尸体。帝都仍能战斗，越来越不像一座共同的城市。", "byz-3", ["byz-army-first"]),
        c("c", "向富商借粮，战后以免税偿还", "缓解危机，留下财政债务", { people: 7, treasury: -7, economy: 5, stability: 3 }, "私人粮仓打开，面包价格回落。每一袋麦子都写进未来的免税契约，战后的国库已提前失去一部分收入。", "byz-3", ["byz-merchant-grain"]),
      ],
    ),
    e(
      "byz-3", "III · Northern Wind", "保加尔使团", "宫廷翻译",
      "保加尔汗愿从北面袭击围城军，但要求黄金、贸易特权和边境承认。部分将领拒绝向旧敌低头，另一些人说帝都没有资格挑选完美盟友。",
      "外交的价值常在于让一个威胁暂时成为另一个威胁的问题。",
      [
        c("a", "接受条件，结成战时同盟", "显著降低外患，付出财政代价", { diplomacy: 13, threat: -12, treasury: -9, legitimacy: 3 }, "保加尔骑兵袭击敌军后营，围城线第一次松动。金库更空了，北境却暂时有了共同敌人。", "byz-4", ["byz-bulgar-alliance"]),
        c("b", "只付佣金，不承认长期特权", "保持边界立场，合作有限", { diplomacy: 6, threat: -6, treasury: -5, legitimacy: 5 }, "北方骑兵发动一次突袭后退去。你买到一场战斗，没有买到一段稳定关系。", "byz-4", ["byz-bulgar-hire"]),
        c("c", "拒绝交易，依靠城防独自支撑", "维护威望，继续承压", { legitimacy: 8, military: 4, threat: 7, diplomacy: -8 }, "使团离开城门。守军为帝国不屈而欢呼，敌军营地却没有因此少一顶帐篷。", "byz-4", ["byz-alone"]),
      ],
    ),
    e(
      "byz-4", "IV · After the Siege", "城门再开", "广场宣告",
      "严冬、疫病与海战迫使围城军撤退。市民涌上街头亲吻城墙，军区将领则带着军队进入帝都接受奖赏。你是胜利的新皇，也仍是靠边军拥立的新皇。",
      "外敌退去后，救国联盟很快会重新变成权力竞争。",
      [
        c("a", "举行公共感恩礼，奖赏军民而非个人", "共享胜利，巩固正统", { legitimacy: 12, people: 9, culture: 4, treasury: -4 }, "广场上同时念出军团、船工与面包工的名字。胜利不再只属于宫廷，新王朝也第一次显得属于这座城市。", "byz-5", ["byz-shared-victory"]),
        c("b", "重赏军区将领，扩充近卫军", "确保军事忠诚，财政承压", { military: 10, stability: 5, treasury: -10, people: -3 }, "黄金腰带与土地赏赐送入军营。将领宣誓效忠，普通市民却发现胜利后的第一笔税仍落在自己身上。", "byz-5", ["byz-reward-generals"]),
        c("c", "解散入城边军，收回将领印信", "强化中央，可能触发叛乱", { ideology: 9, stability: -6, military: -5, legitimacy: 5 }, "军旗离开帝都时没有乐声。皇权摆脱了拥立者的阴影，也在各军区留下关于背叛的低语。", "byz-5", ["byz-curb-generals"]),
      ],
      [
        { flag: "byz-ration", narrative: "公平配给让帝都撑过了冬天，严寒与海战终于迫使围城军撤退。市民把面包和胜利联系在一起，军区将领却也带兵入城要求奖赏。" },
      ],
    ),
    e(
      "byz-5", "V · The Themes", "军区与土地", "财政总监",
      "安纳托利亚军区既负责征兵，又控制大片税源。大地主不断吞并小农土地，失地农民无法继续承担军役。财政官建议清丈，军区将领认为这是帝都削弱边防。",
      "帝国的士兵不是凭空出现的，他们站在一块能养活家人的土地上。",
      [
        c("a", "限制兼并，恢复小农军役田", "重建兵农基础，得罪豪强", { military: 8, economy: 8, people: 7, stability: -6 }, "测量绳穿过贵族庄园，小块军役田重新登记。边军得到稳定兵源，地方豪强开始资助反对你的声音。", "byz-6", ["byz-smallholders"]),
        c("b", "承认大庄园，以税额换军队", "财政快速恢复，地方权力坐大", { treasury: 11, military: 5, stability: -5, people: -5 }, "庄园主按约提供税银与骑兵。帝国账册好看起来，却越来越依赖几位可以讨价还价的地方主人。", "byz-6", ["byz-estates"]),
        c("c", "逐区清丈，先在皇室领地试行", "缓慢改革，阻力较小", { economy: 6, treasury: 5, stability: 4, military: 2 }, "改革从皇室土地开始，没有壮观的冲突。几年后，军区才发现新的丈量法已经成为无法轻易拒绝的惯例。", "byz-6", ["byz-gradual-land"]),
      ],
    ),
    e(
      "byz-6", "VI · Holy Images", "圣像之争", "牧首进谏",
      "小亚细亚的军人把连年失败归咎于圣像崇敬，部分主教则坚持圣像连接信徒与圣者。你担心教会财富和地方崇拜削弱皇权，也知道强行毁像会撕裂帝国。",
      "信仰从来不只存在于教义里，它也住在家庭记忆、地方权力与帝国政治之中。",
      [
        c("a", "禁止公共崇拜圣像，保留私人持有", "加强思想控制，制造宗教裂痕", { ideology: 13, treasury: 5, culture: -10, people: -8 }, "宫殿与军营的圣像被撤下，许多家庭却把小像藏进箱底。命令统一了墙面，没有统一人的祈祷。", "byz-7", ["byz-iconoclasm"]),
        c("b", "召开宗教会议，暂禁毁像与强迫崇拜", "降低冲突，皇权控制较弱", { diplomacy: 9, culture: 8, stability: 7, ideology: -5 }, "主教、修士与军人第一次在同一座厅中争辩。没有人获胜，街头却没有因一幅画流血。", "byz-7", ["byz-icon-council"]),
        c("c", "维护圣像传统，整顿教产税收", "安抚教会，同时改善财政", { culture: 9, legitimacy: 7, treasury: 6, ideology: -4 }, "教堂钟声为皇令欢呼，修道院也被要求公开田产。信仰得以保留，特权不再完全隐身于信仰之后。", "byz-7", ["byz-icons-kept"]),
      ],
    ),
    e(
      "byz-7", "VII · Law", "农民法与海事法", "法官会议",
      "查士丁尼法典仍被尊崇，现实中的村社、军区与海贸却产生了大量新习惯。法官请求把土地、水利、航海损失和军役责任整理成更易执行的法令。",
      "法律若只存在于古老书卷中，现实便会由最有力量的人自行解释。",
      [
        c("a", "汇编实用法令，允许村社习惯入法", "提升经济与基层正义", { economy: 9, stability: 8, culture: 7, legitimacy: 5 }, "新的法令用更清楚的语言写成，法官第一次能在海港与村庄引用同一套可理解的规则。", "byz-8", ["byz-practical-law"]),
        c("b", "重申查士丁尼法，不增新条", "维护传统权威，执行脱节", { legitimacy: 8, culture: 4, stability: -3, economy: -2 }, "法庭继续引用古老篇章，帝国看似没有改变。村社纠纷则越来越多地在法庭之外解决。", "byz-8", ["byz-old-code"]),
        c("c", "授权军区自行制定细则", "提高边地效率，削弱统一", { military: 5, economy: 4, stability: -5, ideology: -4 }, "边地命令更快落地，每个军区也开始形成自己的法律语言。帝国更灵活，也更像若干并排的国家。", "byz-8", ["byz-theme-law"]),
      ],
    ),
    e(
      "byz-8", "VIII · Rome", "教宗来信", "西方使节",
      "罗马教宗反对皇帝干预圣像事务，也抱怨意大利税负与伦巴第威胁。你若强硬，西方可能寻找新的保护者；若让步，军区与皇权都会质疑。",
      "帝国仍自称罗马，但旧都已经不再习惯从新罗马接受所有答案。",
      [
        c("a", "承认教宗教务自主，换取名义效忠", "维系东西联系，减少中央控制", { diplomacy: 12, legitimacy: 4, culture: 5, ideology: -7 }, "教宗停止公开对抗，意大利仍在帝国名册上。双方都知道，这份统一更多靠克制而非命令。", "byz-9", ["byz-papal-autonomy"]),
        c("b", "坚持帝国教令，派总督整顿意大利", "强化权威，加速离心", { ideology: 11, military: 3, diplomacy: -11, treasury: -5 }, "总督带着敕令抵达拉文纳，地方抵抗随之增加。帝国守住了原则，失去了更多愿意执行原则的人。", "byz-9", ["byz-control-rome"]),
        c("c", "提供军援对抗伦巴第，宗教争议搁置", "用安全换合作", { diplomacy: 9, military: -5, threat: -4, treasury: -6 }, "东方士兵出现在意大利城墙，争论暂时被共同敌人压下。只要援军还在，信件里的措辞就保持礼貌。", "byz-9", ["byz-aid-rome"]),
      ],
      [
        { flag: "byz-iconoclasm", narrative: "你撤下公共圣像的命令传到罗马，教宗公开反对皇帝干预信仰，也抱怨意大利税负。西方开始寻找不受君士坦丁堡控制的保护者。" },
        { flag: "byz-icon-council", narrative: "宗教会议让圣像争端暂未流血，教宗来信要求把这种克制延伸到意大利，并请求对抗伦巴第人的援助。" },
      ],
    ),
    e(
      "byz-9", "IX · Succession", "紫室之子", "宫廷总管",
      "你的儿子君士坦丁已经成年。军区将领希望他先赴边疆统军，宫廷希望尽早共治加冕，教会则担心继承人会延续最激进的宗教政策。",
      "稳定的继承不是把冠冕提前交给血缘，而是让未来的统治者在接过冠冕前理解它的重量。",
      [
        c("a", "立为共治皇帝，并令参与公开议政", "继承明确，宫廷权力更集中", { stability: 11, legitimacy: 8, ideology: 4, people: 2 }, "第二顶冠冕落在年轻人头上。他必须在群臣面前回答问题，继承第一次不只是一场仪式。", "byz-10", ["byz-coemperor"]),
        c("b", "派赴安纳托利亚统军三年", "获得军事经验，宫廷留下空档", { military: 8, legitimacy: 5, stability: -4, threat: -3 }, "继承人离开紫色寝宫，走进边地军营。将士开始认识他，帝都也开始习惯没有他的政治。", "byz-10", ["byz-heir-command"]),
        c("c", "设摄政与元老会议约束继承", "降低个人风险，决策更复杂", { stability: 7, diplomacy: 5, ideology: -5, culture: 4 }, "继承法令列出摄政者和否决程序。皇族不满束缚，帝国却第一次为坏皇帝准备了制度上的刹车。", "byz-10", ["byz-limited-succession"]),
      ],
    ),
    e(
      "byz-10", "Finale · New Rome", "帝国的新边界", "御前会议",
      "围城已成为记忆，边疆仍不断变化。你可以恢复旧疆的雄心，把资源投向叙利亚与意大利；也可以承认帝国必须围绕安纳托利亚、巴尔干和海峡重新组织。",
      "一个文明的延续，有时依靠收复过去，有时依靠承认过去已经无法完整回来。",
      [
        c("a", "整军东征，夺回叙利亚门户", "追求反攻，承担高额成本", { military: 12, legitimacy: 8, treasury: -11, threat: 2 }, "军旗再次越过托罗斯山脉。帝国从守城者变回进攻者，也把刚恢复的余力投入漫长边疆。", null, ["byz-final-offensive"]),
        c("b", "巩固军区与海峡，经营核心疆域", "建立可持续防御国家", { stability: 11, economy: 10, threat: -8, legitimacy: 3 }, "道路、粮仓与舰队围绕核心疆域重新布局。地图缩小了，帝国的每一道命令却比从前更能抵达。", null, ["byz-final-core"]),
        c("c", "以贸易与联姻构筑多国缓冲带", "外交优先，减少直接统治", { diplomacy: 14, economy: 6, military: -4, threat: -7 }, "商船和使团取代部分边军。帝国边缘不再完全服从，却愿意为了共同利益保持门路畅通。", null, ["byz-final-network"]),
      ],
    ),
  ],
  endings: [
    {
      id: "byz-revival", eyebrow: "Basileia Romaion", title: "罗马再兴",
      description: "军区重新供养边军，海峡贸易恢复，帝国从围城废墟中站起。君士坦丁堡不再只是幸存的城市，而重新成为能塑造周边世界的中心。",
      commentary: "你没有试图一夜恢复查士丁尼的版图，而是先让税、土地、法律和继承重新工作。文明的复兴不在金色穹顶，而在制度又能穿过穹顶的阴影抵达边地。",
      conditions: [{ stat: "stability", operator: "gte", value: 58 }, { stat: "economy", operator: "gte", value: 55 }, { stat: "military", operator: "gte", value: 68 }, { stat: "threat", operator: "lte", value: 64 }],
    },
    {
      id: "byz-schism", eyebrow: "破碎的圣容", title: "圣像风暴",
      description: "帝国守住了城墙，却在教堂与家庭之间裂开。毁像与护像者互相定罪，意大利远离，军区也把神学当作挑战皇权的旗帜。",
      commentary: "你试图用一道命令统一信仰，最终只统一了人们对强迫的记忆。君主可以规定公共秩序，却无法让内心按军令改变方向。",
      conditions: [{ stat: "culture", operator: "lte", value: 58 }, { stat: "diplomacy", operator: "lte", value: 38 }, { stat: "ideology", operator: "gte", value: 60 }],
    },
    {
      id: "byz-fall", eyebrow: "城墙失守", title: "新罗马的黄昏",
      description: "粮仓见底，舰队烧尽，军区援兵没有抵达。敌军旗帜越过城墙，千年帝都在钟声与火光中失去自己的名字。",
      commentary: "城墙从不独自保卫文明。它需要粮食、盟友、信任与愿意继续站在上面的人。你把太多希望押在坚固的石头上，忘了石头也由人守。",
      conditions: [{ stat: "threat", operator: "gte", value: 82 }, { stat: "treasury", operator: "lte", value: 22 }],
    },
    {
      id: "byz-endure", eyebrow: "铁与金的边境", title: "帝都不落",
      description: "帝国没有恢复旧日辽阔，却守住海峡、安纳托利亚与巴尔干的道路。金色穹顶下，下一代继续争论信仰与边界。",
      commentary: "你给帝国的不是胜利终章，而是继续书写的资格。历史上许多伟大文明，正是依靠一次次不完美的幸存，才等到新的可能。",
      conditions: [],
    },
  ],
};
