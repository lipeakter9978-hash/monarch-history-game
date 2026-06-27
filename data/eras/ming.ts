import type { Era } from "@/types/game";
import { choice as c, event as e } from "./helpers";

export const mingEra: Era = {
  id: "late-ming",
  name: "明末危局",
  subtitle: "山河欲坠",
  years: "公元 1628 年",
  region: "中国",
  civilization: "大明",
  difficulty: "绝境",
  playstyle: "财政 · 内政",
  challenges: ["辽饷枯竭", "党争积弊", "流寇四起"],
  summary: "十七岁的皇帝接过一座看似庞大、内部却处处漏水的帝国。你拥有天下名义，能调动的银子却撑不过下一个冬天。",
  background: "天启七年，你继承皇位。厂卫与党争割裂朝堂，辽东军费吞噬国库，陕北旱灾把饥民推向驿道。每个人都请求你立即解决他眼前的危机，但帝国已经没有足够资源同时回答所有人。",
  ruler: "崇祯帝朱由检",
  motto: "朕非亡国之君，臣皆亡国之臣乎？",
  image: "/images/eras/ming.jpg",
  accent: "#8d3430",
  initialState: {
    economy: 38, military: 49, diplomacy: 35, people: 42, stability: 30,
    culture: 70, ideology: 66, treasury: 24, legitimacy: 76, threat: 82,
  },
  characters: [
    { name: "袁崇焕", role: "蓟辽督师", stance: "主张凭坚城、火器与议和争取时间" },
    { name: "孙承宗", role: "兵部尚书", stance: "重守辽西走廊，也重将帅信任" },
    { name: "徐光启", role: "礼部尚书", stance: "相信火器、农政和实学可以救时" },
  ],
  events: [
    e(
      "ming-1", "第一章 · 新君", "阉党名册", "都察院上奏",
      "登基第三日，弹劾魏忠贤的奏疏已经堆到御案边缘。东林旧臣要求彻底清算，厂卫官校则握着遍布州县的耳目。你可以拔掉毒瘤，也可能连同帝国所剩不多的执行能力一并拔去。",
      "肃清能带来正义，正义若只剩名单，也会变成下一轮报复。",
      [
        c("a", "逮捕首恶，保留可用官吏", "有限清算，避免行政真空", { stability: 8, legitimacy: 9, ideology: 3, people: 4 }, "魏忠贤失势，首恶伏法，基层文书仍有人传递。朝野看见新政，也看见你没有让清算无限扩大。", "ming-2", ["ming-limited-purge"]),
        c("b", "尽逐阉党，重建清议朝廷", "声望大振，行政震荡", { legitimacy: 13, culture: 6, stability: -8, treasury: -3 }, "诏狱一夜间换了囚徒，成百官员被罢。士林欢呼，许多州县却发现新任长官还在赴任路上。", "ming-2", ["ming-full-purge"]),
        c("c", "暂缓清算，以厂卫先查亏空", "强化控制，损害道德声望", { treasury: 7, ideology: 9, stability: 4, legitimacy: -8 }, "厂卫把旧账一册册送来，国库追回少量银钱。朝臣却开始怀疑，新皇只是换了握刀的手。", "ming-2", ["ming-keep-guards"]),
      ],
    ),
    e(
      "ming-2", "第二章 · 辽东", "五年复辽", "袁崇焕奏对",
      "袁崇焕在平台召对时许下五年复辽。宁远红夷大炮尚能震慑后金，辽西城堡却每月吞下巨额军饷。朝臣有人赞其壮志，也有人说这是欺君。",
      "边将需要信任，皇帝需要证据。可边关最缺的，往往正是能让两者同时成立的时间。",
      [
        c("a", "授全权整饬辽防，定期核饷", "提高边防，保留监督", { military: 11, stability: 4, treasury: -8, threat: -8 }, "军令终于不再从北京层层遥制。宁远开始整补，核饷官也随之出关，信任与监督被迫并行。", "ming-3", ["ming-trust-yuan"]),
        c("b", "分权诸将，令兵部遥制", "避免将权过重，效率下降", { stability: 6, ideology: 6, military: -5, threat: 4 }, "每一道军令都多了印信，也多了数日。将领彼此牵制，北京感到安心，边墙却不等批复。", "ming-3", ["ming-divide-command"]),
        c("c", "暗许议和，先省辽饷", "换取喘息，承担政治风险", { treasury: 10, diplomacy: 8, legitimacy: -7, threat: -3 }, "密使越过边墙。战场短暂安静，朝中一旦得知，‘卖国’二字也会比敌骑更快抵达京城。", "ming-3", ["ming-secret-peace"]),
      ],
    ),
    e(
      "ming-3", "第三章 · 大旱", "陕北无雨", "延安府急报",
      "陕北连年无雨，树皮也被剥尽。地方请求赈粮，户部说太仓只够京军三月；加派辽饷则会让更多农户逃亡。驿卒与矿徒已经开始结伙。",
      "饥荒不是天意的判词，而是国家决定谁先吃饭时写下的政治。",
      [
        c("a", "停征灾区三年，开常平仓赈济", "民心回升，国库更紧", { people: 14, legitimacy: 7, treasury: -12, stability: 3 }, "仓门在军士看守下打开。粮不足以填满每只碗，却让许多人不必在官道上拿起刀。", "ming-4", ["ming-famine-relief"]),
        c("b", "向江南加征商税，专项赈陕", "转移负担，触怒商绅", { treasury: 8, people: 6, economy: -6, stability: -4 }, "赈粮西运，江南市舶与商号开始抵制新税。帝国的一端得救，另一端把不满写进账簿。", "ming-4", ["ming-commercial-tax"]),
        c("c", "维持辽饷，命地方自筹赈济", "保边防，放任基层崩坏", { military: 5, treasury: 3, people: -13, threat: -2 }, "北京的边军粮饷没有断，陕北县衙却陆续空了。流民队伍从几十人变成几千人。", "ming-4", ["ming-ignore-famine"]),
      ],
    ),
    e(
      "ming-4", "第四章 · 清流", "廷杖与奏疏", "内阁票拟",
      "东林、复社与旧阉党余脉互相攻讦，每一次兵败都能变成清除异己的理由。你勤于批阅，却越来越相信只有自己看得清局势。内阁请求恢复集体票拟，言官则要求扩大言路。",
      "勤政若不信任任何人，只会让整个帝国在御案前排成一条无尽队伍。",
      [
        c("a", "恢复内阁票拟，重大事项留痕会商", "提升行政协同，削弱独断", { stability: 11, culture: 5, ideology: -4, legitimacy: 4 }, "奏疏不再直接涌向你一人。争论仍尖锐，却必须在同一张票拟上留下可追责的名字。", "ming-5", ["ming-cabinet-rule"]),
        c("b", "亲批一切，严惩结党", "强化皇权，决策瓶颈加重", { ideology: 10, legitimacy: 3, stability: -7, culture: -4 }, "夜半宫灯从未熄灭。你知道每一件事，却越来越没有人敢告诉你哪些事已经无法完成。", "ming-5", ["ming-personal-rule"]),
        c("c", "开放言路，但禁止互列名单", "改善监督，朝争仍存", { culture: 9, legitimacy: 6, stability: 2, ideology: -2 }, "言官可以议政，不能以朋党名册定罪。朝堂依旧喧闹，但奏疏里终于重新出现具体的粮价、兵额与河工。", "ming-5", ["ming-open-remonstrance"]),
      ],
    ),
    e(
      "ming-5", "第五章 · 驿路", "裁驿省银", "户部上奏",
      "户部提出裁撤偏远驿站，每年可省数十万两。地方官提醒，失业驿卒熟悉道路、会骑马，也最容易被流寇吸纳；军报同样依赖这些驿路。",
      "账面上的冗费，可能是现实中维系秩序的最后一根细线。",
      [
        c("a", "全面裁驿，银两转作辽饷", "快速省钱，扩大失业与信息风险", { treasury: 12, military: 3, people: -9, stability: -7 }, "驿站牌匾成批摘下。辽东收到一笔军饷，成千熟悉道路的人却带着马匹和怨气消失在州县之间。", "ming-6", ["ming-cut-posts"]),
        c("b", "整并驿站，转驿卒为巡检与运粮", "节支有限，保留基层网络", { treasury: 5, stability: 8, military: 4, economy: 2 }, "部分驿站合并，驿卒换上巡检号衣。省下的钱不算惊人，道路与军报却仍然有人照看。", "ming-6", ["ming-reform-posts"]),
        c("c", "维持驿制，另查宗藩与官俸亏空", "触碰权贵，基层获保全", { people: 6, legitimacy: 5, treasury: 4, stability: -5 }, "驿站得以保留，清查的目光转向藩府和冗官。市井称快，宗室奏疏却像雪片一样飞入北京。", "ming-6", ["ming-protect-posts"]),
      ],
      [
        { flag: "ming-famine-relief", narrative: "赈粮刚沿驿路送入陕北，户部便提出裁撤偏远驿站以省银。地方官提醒，这些驿卒既运粮传报，也是饥荒中最后一批仍有差事的人。" },
      ],
    ),
    e(
      "ming-6", "第六章 · 己巳", "兵临北京", "京营战报",
      "后金骑兵绕道入塞，烽火突然出现在北京近郊。袁崇焕率关宁军千里回援，京中却流传他故意纵敌入关。士民惊惶，言官请立刻下狱审问。",
      "危机中的谣言总比援军快。你是用一个人的死安抚恐惧，还是冒险让事实先说话？",
      [
        c("a", "令袁崇焕继续御敌，战后公开会审", "保住指挥体系，承担政治压力", { military: 10, threat: -9, stability: -3, legitimacy: 4 }, "关宁军在城外列阵，敌骑终于退去。疑问没有消失，但审判至少不再发生在炮声最响的时候。", "ming-7", ["ming-save-yuan"]),
        c("b", "立即下狱，以孙承宗接防", "平息舆论，重创军心", { stability: 7, legitimacy: 3, military: -11, threat: 8 }, "诏狱大门合上，城中传来叫好。关宁军却在营中沉默，他们不知道下一次谁还敢替朝廷承担败报。", "ming-7", ["ming-kill-yuan"]),
        c("c", "解除兵权，软禁待查", "折中处置，指挥仍受影响", { stability: 3, military: -5, threat: 3, ideology: 4 }, "袁崇焕交出佩剑，案件被压入密匣。你避免了立即杀将，也让前线在最危险的时刻失去熟悉的主帅。", "ming-7", ["ming-suspend-yuan"]),
      ],
    ),
    e(
      "ming-7", "第七章 · 流寇", "招抚还是进剿", "兵部廷议",
      "陕西、河南的饥民与驿卒结成各路流寇。官军追剿时他们散入山中，饥荒一来又重新聚集。洪承畴请求集中兵力，地方官则说只杀人不能让雨落下。",
      "叛乱既是军事问题，也是有人已经找不到继续守法的理由。只解决其中一个，另一个会回来。",
      [
        c("a", "剿抚并用，给归农者田粮", "综合治理，财政压力大", { stability: 10, people: 9, treasury: -10, military: 3 }, "许多饥民交出兵器换取种子，顽固首领仍被追剿。道路慢慢恢复，却需要朝廷持续兑现承诺。", "ming-8", ["ming-suppress-and-relief"]),
        c("b", "集中精兵，限期尽剿", "短期军事见效，民怨加深", { military: 11, stability: 4, people: -11, treasury: -6 }, "几支流寇被击溃，首级送抵京师。幸存者钻进更远的山谷，并学会不再相信招抚旗。", "ming-8", ["ming-total-suppression"]),
        c("c", "大赦并免灾区税，暂缓追剿", "快速缓和，可能纵容首领", { people: 13, legitimacy: 6, military: -5, stability: -2 }, "大批流民返乡，县城重新开市。几名首领却保留部众，等待朝廷下一次失信。", "ming-8", ["ming-grand-amnesty"]),
      ],
    ),
    e(
      "ming-8", "第八章 · 西法", "红夷大炮", "徐光启上奏",
      "澳门工匠和传教士带来火炮、历法与测绘术。徐光启请求设局制造并训练炮手，保守官员担心西学动摇礼制，户部则只问每门炮要多少银。",
      "一个衰弱的帝国最容易把陌生当成威胁，也最没有资格拒绝真正有用的陌生。",
      [
        c("a", "设火器局与译馆，长期培养人才", "军技文化共同提升，花费较大", { military: 10, culture: 10, treasury: -8, threat: -5 }, "炮声在试验场响起，译馆里同时出现天文、农政与算学。新知终于不再只是一件进口武器。", "ming-9", ["ming-western-science"]),
        c("b", "只购大炮，暂不传播西学", "快速补强边防，能力难以沉淀", { military: 8, treasury: -10, culture: -3, threat: -4 }, "重炮运上城头，却仍需依赖少数外来炮师。朝廷买到了器物，没有真正学会制造它的体系。", "ming-9", ["ming-buy-cannons"]),
        c("c", "禁传教，但保留徐光启农政试验", "优先农业，思想更封闭", { economy: 8, people: 5, ideology: 7, culture: -5 }, "新作物与水利法进入试田，教堂却被限制。百姓得到更耐旱的种子，知识的边界仍由禁令划定。", "ming-9", ["ming-agriculture-only"]),
      ],
      [
        { flag: "ming-save-yuan", narrative: "京师保卫战证明火炮与稳定指挥同样重要。徐光启请求设局制造红夷大炮并培养炮手，保守官员仍担心西学越过器物进入人心。" },
      ],
    ),
    e(
      "ming-9", "第九章 · 南迁", "守北京还是留南京", "内阁密议",
      "北方战线不断内缩，南京仍保留六部与漕运体系。有人建议太子南下监国，为最坏局面保留国本；言官痛斥这是未战先逃。你知道北京是祖宗陵寝所在，也知道一个王朝不该只剩一座城。",
      "迁都可能保存国家，也可能摧毁尚存的信心。最坏的决定往往不是退或不退，而是直到最后仍不准备。",
      [
        c("a", "遣太子南京监国，建立双重中枢", "保留退路，朝廷出现分心", { stability: 7, legitimacy: 5, diplomacy: 3, ideology: -5 }, "太子沿运河南下，南京官署重新点灯。北京议论纷纷，但帝国终于有了不随一座城共同沉没的准备。", "ming-10", ["ming-southern-court"]),
        c("b", "君臣死守北京，不言迁都", "凝聚正统，失败代价极高", { legitimacy: 10, military: 5, stability: 3, threat: 5 }, "迁都奏疏被烧毁。京城士气一振，所有退路也在同一团火里化成灰。", "ming-10", ["ming-stay-beijing"]),
        c("c", "秘密转运档案银粮，暂不迁人", "务实准备，保密带来猜疑", { treasury: 7, stability: 2, legitimacy: -4, economy: 3 }, "漕船悄然多装了档案与银箱。朝中无人公开谈论退路，南京却开始有能力在一夜之间接续政令。", "ming-10", ["ming-secret-backup"]),
      ],
    ),
    e(
      "ming-10", "终章 · 城下", "最后的诏书", "司礼监急报",
      "流寇已逼近畿辅，关外军报同时告急。京营名册上有十万兵，城墙下却只集结起几千人。你可以向士绅募银、调关宁军入援，或带着朝廷南下重组山河。天快亮了。",
      "亡国从来不是最后一日突然发生。最后一日只负责让此前所有没有解决的问题同时抵达。",
      [
        c("a", "公开罪己，减免欠税，召天下勤王", "用政治信任换最后动员", { people: 13, legitimacy: 10, military: 5, treasury: -4 }, "罪己诏贴遍城门，不再只责臣民。各地勤王兵未必都能赶到，但许多人第一次相信这场守城也在守他们。", null, ["ming-final-reform"]),
        c("b", "尽调关宁精锐回京决战", "集中兵力，放弃北线", { military: 13, threat: 8, treasury: -9, stability: 3 }, "山海关内外的军旗转向北京。京城得到最后一支强军，北方门户也向另一个敌人敞开。", null, ["ming-final-battle"]),
        c("c", "护太子与中枢南下，留将固守", "放弃首都，保存国祚", { stability: 8, diplomacy: 6, legitimacy: -8, threat: -4 }, "宫门在夜色中打开，车驾没有仪仗。北京仍将经历它的命运，但大明的印信与继承人向南抵达了下一页。", null, ["ming-final-south"]),
      ],
    ),
  ],
  endings: [
    {
      id: "ming-revival", eyebrow: "再造山河", title: "崇祯中兴",
      description: "赈济、军制与朝议终于形成彼此支撑的秩序。流寇失去饥民之海，边军重新得到可核验的粮饷，大明在最窄的一线间稳住了山河。",
      commentary: "你没有靠一道圣旨扭转时代，而是承认帝国的问题彼此相连。中兴不是君主个人意志的胜利，是君主终于让制度、人才和百姓不必互相牺牲。",
      conditions: [{ stat: "stability", operator: "gte", value: 56 }, { stat: "people", operator: "gte", value: 58 }, { stat: "military", operator: "gte", value: 58 }, { stat: "treasury", operator: "gte", value: 28 }],
    },
    {
      id: "ming-southern", eyebrow: "衣冠南渡", title: "留都续祚",
      description: "北京城破，南京却在数日内接续了诏令、税粮与军队。失去北方是无法粉饰的失败，但王朝没有在煤山的一棵树下结束。",
      commentary: "退却不是荣耀，却可能是责任。你承受了放弃祖宗之都的骂名，让后来者仍有国家可以挽救。历史有时要求君主在名节与众生命运之间，选择更沉重的那一个。",
      conditions: [{ stat: "stability", operator: "gte", value: 42 }, { stat: "legitimacy", operator: "gte", value: 52 }],
      requiredFlags: ["ming-final-south"],
    },
    {
      id: "ming-fall", eyebrow: "甲申三月", title: "煤山残雪",
      description: "城门从内部打开，群臣散去，国库里再也找不到一笔能够召来援军的银子。你在黎明前走上煤山，大明二百七十六年的钟声至此中断。",
      commentary: "你勤政、节俭，也从未真正逃避责任；但勤奋不能弥补不信任，个人意志不能替代能够工作的国家。亡国不是一人之罪，最后的选择却仍由你承担。",
      conditions: [{ stat: "stability", operator: "lte", value: 28 }, { stat: "threat", operator: "gte", value: 78 }],
    },
    {
      id: "ming-survive", eyebrow: "危城孤灯", title: "苦撑危局",
      description: "北京仍在，辽东仍危，流寇仍未根绝。你的改革救下一些地方，也被另一些旧习吞没。帝国没有倒下，只是继续在每一个冬天透支下一个春天。",
      commentary: "你争取到了时间，却还没有把时间变成改变。君主最容易误认的胜利，就是把今日没有发生的崩溃当成问题已经解决。",
      conditions: [],
    },
  ],
};
