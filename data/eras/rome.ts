import type { Era } from "@/types/game";
import { choice as c, event as e } from "./helpers";

export const romeEra: Era = {
  id: "late-rome-republic",
  name: "罗马共和末期",
  subtitle: "卢比孔河",
  years: "公元前 49 年",
  region: "世界",
  civilization: "罗马共和国",
  difficulty: "艰难",
  playstyle: "政治 · 军事",
  challenges: ["元老院对立", "军团忠诚", "共和合法性"],
  summary: "你的军团忠于你，元老院却宣布你为公敌。跨过那条浅河之后，罗马的法律、土地和军队都将重新回答权力属于谁。",
  background: "高卢战争让凯撒拥有荣耀、财富与一支只听从他的军队。元老院要求解散军团，以庞培为首的对手准备审判你。共和国的制度仍在运转，却已经无法让失败者相信自己还能安全地活着。",
  ruler: "盖乌斯·尤利乌斯·凯撒",
  motto: "越过河流容易，回到法律很难。",
  image: "/images/eras/rome.jpg",
  accent: "#8f4a36",
  initialState: {
    economy: 61, military: 80, diplomacy: 52, people: 60, stability: 27,
    culture: 72, ideology: 43, treasury: 58, legitimacy: 45, threat: 68,
  },
  characters: [
    { name: "马克·安东尼", role: "护民官与将领", stance: "相信军团和果断行动胜过元老院程序" },
    { name: "西塞罗", role: "元老与演说家", stance: "恐惧内战，也恐惧个人凌驾共和国" },
    { name: "布鲁图斯", role: "元老", stance: "在私人情谊与共和理想间摇摆" },
  ],
  events: [
    e(
      "rome-1", "Act I · The River", "卢比孔河夜", "第十三军团军议",
      "冬雨把卢比孔河变成一条灰色细线。你若率军越过，便违反将领不得带兵进入意大利的法律；若解散军团回罗马受审，多年的胜利可能只换来流放。士兵们在火堆旁等待。",
      "共和国的崩裂，并非从河水开始，而是从每一方都不再相信法律能保护失败者开始。",
      [
        c("a", "全军渡河，向罗马进军", "夺取主动，公开挑战元老院", { military: 10, stability: -8, legitimacy: -6, threat: -8 }, "军团踏入意大利。沿途城镇没有抵抗，但每一步都把政治争端变成了内战。", "rome-2", ["rome-crossed"]),
        c("b", "只带一军团护身，继续谈判", "保留压力与妥协空间", { diplomacy: 9, military: 3, stability: -3, legitimacy: 4 }, "你越过河流，却让大部队留在北岸。罗马仍感到威胁，也仍有一扇门没有完全关上。", "rome-2", ["rome-limited-crossing"]),
        c("c", "解散军团，以公民身份返罗马", "恢复法理，个人风险极高", { legitimacy: 14, diplomacy: 7, military: -13, stability: 3 }, "鹰旗被收起，老兵含泪离营。你把生命交给共和国程序，也迫使对手公开决定他们是否仍尊重那套程序。", "rome-2", ["rome-disbanded"]),
      ],
    ),
    e(
      "rome-2", "Act II · Civil War", "庞培东撤", "侦骑报告",
      "庞培和大批元老离开意大利，准备在希腊集结军团。罗马几乎不设防。安东尼主张追击，财务官提醒国库仍由保守派控制，西塞罗则请求你宣布宽赦。",
      "夺取首都能赢得道路，却不一定赢得共和国。如何对待逃走的敌人，会决定留下的人为何服从。",
      [
        c("a", "追击庞培，先摧毁其军队", "军事决战优先", { military: 10, treasury: -8, threat: -10, diplomacy: -5 }, "军团没有停留在罗马的欢呼里，而是转向布林迪西。庞培逃往希腊，战争的范围扩展到整个地中海。", "rome-3", ["rome-chase-pompey"]),
        c("b", "进入罗马，宣布宽赦与恢复秩序", "争取合法性，给对手整军时间", { legitimacy: 12, people: 8, stability: 7, threat: 5 }, "城门向你打开。没有清算名单，市民重新领到粮食；庞培也因此获得几个月整顿东方军团。", "rome-3", ["rome-clemency"]),
        c("c", "扣押国库，分兵控制意大利", "快速取得资源，激化政治冲突", { treasury: 15, military: 4, legitimacy: -10, stability: -2 }, "萨图尔努斯神庙的国库被强行开启。军饷得以发放，共和派却把这一天称为自由被撬锁的日子。", "rome-3", ["rome-seize-treasury"]),
      ],
    ),
    e(
      "rome-3", "Act III · The City", "面包与债务", "平民保民官",
      "内战让利息飞涨，债务人要求废除全部欠款，放贷元老威胁关闭信用。罗马贫民还在等待来自西西里的谷物船。军团能占领广场，却不能让市集重新运转。",
      "革命最响亮的口号往往只有一句，重建信用却需要每个人接受自己只能得到一部分公正。",
      [
        c("a", "减免利息，按战前价格折算资产", "平衡债务双方", { economy: 9, people: 8, stability: 6, treasury: -3 }, "债务没有消失，却重新变得可以偿还。双方都不完全满意，市场因此重新开门。", "rome-4", ["rome-debt-compromise"]),
        c("b", "全面废债，争取平民与老兵", "民心大涨，信用崩坏", { people: 14, legitimacy: 4, economy: -10, treasury: -5 }, "债务石板被公开销毁，广场欢呼。商人停止放贷，下一季播种所需的钱也随之消失。", "rome-4", ["rome-cancel-debt"]),
        c("c", "维护契约，扩大免费谷物配给", "保护金融，以财政安民", { economy: 6, treasury: -10, people: 5, stability: 2 }, "债权得以保全，谷仓却迅速见底。罗马暂时安静，财政官开始计算还能安静几个月。", "rome-4", ["rome-grain-dole"]),
      ],
    ),
    e(
      "rome-4", "Act IV · Pharsalus", "法萨卢斯之后", "军团战报",
      "庞培的军队在法萨卢斯溃败，成千名罗马公民放下武器。将领请求处决首脑以绝后患，布鲁图斯也在俘虏之列。你曾宣称自己的胜利不会成为苏拉式清洗。",
      "宽恕可以修复共同体，也可能让被宽恕者保留再次反对你的力量。",
      [
        c("a", "赦免降者，邀请元老返政", "扩大合法性，保留反对派", { legitimacy: 13, diplomacy: 8, stability: 3, threat: 3 }, "佩剑被归还给许多昨日的敌人。罗马第一次看见胜者没有列出死亡名单，也有人把宽恕理解为你需要他们的承认。", "rome-5", ["rome-pardon"]),
        c("b", "审判首脑，普通士兵遣散", "有限惩罚，稳定军心", { stability: 8, military: 4, legitimacy: 2, people: -3 }, "几名首脑在公开审判后获罪，大多数士兵回乡。你避免了屠杀，也明确告诉元老失败仍有代价。", "rome-5", ["rome-trials"]),
        c("c", "处决核心政敌，没收财产", "消除威胁，走向恐怖政治", { threat: -10, treasury: 9, stability: 4, legitimacy: -12 }, "名单重新出现在广场。共和国记得苏拉的旧血，如今同样的恐惧换了一个胜利者的名字。", "rome-5", ["rome-proscription"]),
      ],
      [
        { flag: "rome-clemency", narrative: "你在罗马宣布过宽赦，如今庞培军在法萨卢斯溃败，布鲁图斯也在俘虏之列。将领们等待你证明，宽容究竟是原则还是夺城时的口号。" },
      ],
    ),
    e(
      "rome-5", "Act V · Egypt", "亚历山大港", "王宫使者",
      "追至埃及后，你收到庞培被杀的头颅。托勒密王室争夺王位，克利奥帕特拉请求你裁决。亚历山大港的粮船与财富足以决定罗马下一年的稳定。",
      "罗马自称为盟友调停，却越来越习惯让别国的王位服务于自己的战争。",
      [
        c("a", "支持克利奥帕特拉，换取粮食与舰队", "建立强力盟友，也引来依附争议", { diplomacy: 11, treasury: 9, threat: -4, legitimacy: -5 }, "尼罗河粮船驶向罗马，埃及王位重新稳定。元老们却开始议论你是否把共和国的命运系在一位外国女王身上。", "rome-6", ["rome-cleopatra"]),
        c("b", "调停共治，不长期驻军", "保持平衡，收益有限", { diplomacy: 8, legitimacy: 6, treasury: 3, stability: 2 }, "王室接受脆弱的共治，罗马军团撤出宫区。你得到一份盟约，没有得到一座私人的东方王国。", "rome-6", ["rome-egypt-balance"]),
        c("c", "将埃及置于罗马直接监督", "控制粮源，扩大帝国负担", { treasury: 12, military: 5, diplomacy: -9, threat: 5 }, "罗马官员接管粮仓，港口开始按你的命令装船。埃及也从盟友变成一片需要军团长期看守的土地。", "rome-6", ["rome-annex-egypt"]),
      ],
    ),
    e(
      "rome-6", "Act VI · Veterans", "老兵的土地", "军团代表",
      "跟随你十年的老兵要求土地。意大利自由农户担心被强制迁走，行省城市愿提供荒地，却需要道路与水渠。军团忠诚的账单终于摆到桌上。",
      "军人曾替你赢得世界，退伍后他们仍必须成为某个地方的邻居。",
      [
        c("a", "征收大地产闲置土地，补偿后分给老兵", "触怒贵族，兼顾农户", { people: 10, military: 7, economy: 4, stability: -6 }, "测量员进入贵族庄园，老兵得到小块田地。元老痛斥财产权受损，乡村却避免了成片驱逐。", "rome-7", ["rome-land-reform"]),
        c("b", "在行省建立退伍殖民城", "推动边疆发展，罗马化加深", { economy: 9, military: 5, culture: 6, treasury: -7 }, "老兵带着家眷前往高卢与西班牙。道路和市镇随之出现，罗马也把自己的语言与争端带得更远。", "rome-7", ["rome-colonies"]),
        c("c", "用现金和战利品一次结清", "避免土地冲突，耗尽国库", { military: 6, stability: 5, treasury: -13, economy: -2 }, "军团在广场领取银币后解散。田地没有易主，财政官却发现下一场危机再也没有同样的奖赏可发。", "rome-7", ["rome-cash-veterans"]),
      ],
    ),
    e(
      "rome-7", "Act VII · Reform", "日历与公民", "学者索西琴尼",
      "旧历法被祭司和政客任意增删，税期与播种季节已经错位。行省居民也要求更清晰的公民权路径。你有机会修正时间、行政和代表制度，却会触碰无数旧特权。",
      "改革真正改变的不是法条，而是谁还能够从混乱中获利。",
      [
        c("a", "推行新历，扩大行省公民与元老席位", "建设共同政治体", { culture: 12, economy: 7, legitimacy: 8, stability: -4 }, "一年重新与太阳对齐，高卢和西班牙的代表进入元老院。旧贵族嘲笑他们的口音，却无法否认共和国已不只是一座城。", "rome-8", ["rome-inclusive-reform"]),
        c("b", "只改革历法与税制，不动元老院", "行政提升，政治矛盾保留", { economy: 10, culture: 7, treasury: 6, legitimacy: -2 }, "税期与季节重新吻合，商旅称便。元老院仍由熟悉的家族占据，帝国治理和政治代表继续分离。", "rome-8", ["rome-admin-reform"]),
        c("c", "暂缓改革，以胜利庆典稳定人心", "短期声望，错失窗口", { legitimacy: 6, people: 4, treasury: -7, culture: -5 }, "凯旋式让街道铺满花瓣，日历和税册仍旧混乱。罗马记住你的胜利，没有解决胜利之后如何运转。", "rome-8", ["rome-triumph-first"]),
      ],
    ),
    e(
      "rome-8", "Act VIII · The East", "帕提亚远征", "安东尼请战",
      "克拉苏败亡的鹰旗仍在帕提亚人手中。安东尼主张远征东方，用共同敌人团结罗马；西塞罗警告，军功只会让个人权力更难归还。",
      "外部战争可以暂时缝合内部裂痕，也可能只是把裂痕藏在凯旋旗后。",
      [
        c("a", "大举东征，夺回鹰旗", "追求荣耀，风险与成本极高", { military: 11, legitimacy: 7, treasury: -12, threat: 4 }, "军团向叙利亚集结，罗马重新谈论荣誉。你也把最可靠的士兵带离了最不可靠的政治中心。", "rome-9", ["rome-parthia-war"]),
        c("b", "以亚美尼亚缓冲并谈判换旗", "用外交获得有限成果", { diplomacy: 12, threat: -7, treasury: 4, military: -2 }, "使节穿过幼发拉底河，鹰旗在谈判中归还。没有凯旋战俘，边境却得到数年安静。", "rome-9", ["rome-parthia-treaty"]),
        c("c", "取消远征，先安置共和国制度", "政治优先，军团失望", { stability: 10, legitimacy: 6, military: -6, treasury: 5 }, "东方军令被收回。元老院终于有时间讨论权力交接，安东尼和军团却觉得荣耀被文书夺走。", "rome-9", ["rome-no-east"]),
      ],
      [
        { flag: "rome-inclusive-reform", narrative: "行省代表刚进入元老院，安东尼便主张以帕提亚远征团结这个扩大的共和国。西塞罗警告，新公民需要制度，不需要另一位靠军功不可替代的人。" },
      ],
    ),
    e(
      "rome-9", "Act IX · Dictator", "终身独裁官", "元老院使团",
      "元老院献上终身独裁官头衔、金椅与近似王权的荣誉。安东尼认为只有持久权力才能完成改革，布鲁图斯提醒罗马人驱逐国王的记忆仍活着。",
      "权力常以‘完成改革所必需’的名义拒绝归还，而制度最脆弱时，也最难承受权力突然撤离。",
      [
        c("a", "接受终身独裁，拒绝王号", "行政连续，政治恐惧加深", { stability: 9, ideology: 12, legitimacy: -8, threat: -3 }, "你坐上金椅，坚持自己不是国王。罗马人仍看见共和国所有钥匙都已集中在一个人手里。", "rome-10", ["rome-dictator-life"]),
        c("b", "限定五年改革期，公布还权日期", "给权力设置出口", { legitimacy: 12, stability: 7, ideology: -3, diplomacy: 3 }, "还权日期刻上铜板。怀疑没有消失，但反对者第一次能够想象一个不靠刺杀结束个人统治的未来。", "rome-10", ["rome-term-limit"]),
        c("c", "辞去独裁官，改任执政官", "恢复共和形式，控制力下降", { legitimacy: 14, stability: -6, military: -3, people: 5 }, "束棒重新由两名执政官共同持有。广场欢呼，自你退后一步的那刻起，各派也立即向空出的权力涌去。", "rome-10", ["rome-return-republic"]),
      ],
    ),
    e(
      "rome-10", "Final Act · The Ides", "三月十五日", "卡尔普尔尼娅的警告",
      "占卜者警告你提防三月十五，妻子梦见你倒在血中。元老院今日将讨论东方远征与权力安排。密探掌握一些可疑名字，却没有完整证据。",
      "君主与独裁者都害怕阴谋；共和国真正需要的，是让反对不必只能以匕首表达。",
      [
        c("a", "照常赴会，不带卫队", "相信宽恕与共和礼法", { legitimacy: 12, stability: -4, threat: 8, people: 5 }, "你穿过庞培剧场的柱廊，没有士兵跟随。无论门后等待的是辩论还是刀锋，你决定不让恐惧成为最后一项制度。", null, ["rome-final-unarmed"]),
        c("b", "逮捕密报中的元老，带卫队赴会", "确保安全，公开走向专制", { stability: 9, threat: -10, legitimacy: -12, ideology: 8 }, "元老在黎明前被带走，剧场外站满老兵。你活过了这一天，共和国却再也无法假装军队没有进入议事厅。", null, ["rome-final-arrests"]),
        c("c", "取消会议，召集公民大会宣布还权", "以公开政治拆解阴谋", { legitimacy: 14, people: 10, stability: 4, ideology: -8 }, "广场取代密室成为权力交接的场所。反对者仍在，人群却迫使他们用语言而不是刀锋回答你的最后提议。", null, ["rome-final-assembly"]),
      ],
    ),
  ],
  endings: [
    {
      id: "rome-renewed-republic", eyebrow: "Res Publica Restituta", title: "共和国新生",
      description: "还权日期得到遵守，行省代表进入政治中心，军团退回边疆。共和国不再是旧贵族的私产，而成为一个更大、更艰难的共同体。",
      commentary: "你拥有成为国王的力量，却选择给权力留下出口。真正的克制不是拒绝做事，而是完成改革后仍允许别人改变你的改革。",
      conditions: [{ stat: "legitimacy", operator: "gte", value: 70 }, { stat: "stability", operator: "gte", value: 45 }, { stat: "culture", operator: "gte", value: 76 }],
    },
    {
      id: "rome-principate", eyebrow: "Pax Caesaris", title: "凯撒之治",
      description: "反对派被压制，行政、历法与行省秩序在一个中心下迅速统一。罗马得到和平，却开始把和平与一个家族的安全视为同一件事。",
      commentary: "你结束了内战，也让共和国习惯由胜利者决定规则。秩序是珍贵的，但当它只能依赖一个人的寿命时，下一次继承便会重新打开所有伤口。",
      conditions: [{ stat: "stability", operator: "gte", value: 55 }, { stat: "military", operator: "gte", value: 78 }, { stat: "ideology", operator: "gte", value: 55 }],
    },
    {
      id: "rome-ides", eyebrow: "Et tu", title: "三月十五日",
      description: "刀锋在庞培像下落下。你倒下时仍握着未完成的改革名单。刺客宣称共和国自由了，罗马街头却立刻开始寻找下一支可以保护自己的军团。",
      commentary: "宽恕没有自动修复制度，胜利也没有消除恐惧。你的死亡不是共和国复活，而是证明所有派别都已忘记如何在失败后继续共处。",
      conditions: [{ stat: "threat", operator: "gte", value: 62 }, { stat: "stability", operator: "lte", value: 34 }],
      requiredFlags: ["rome-final-unarmed"],
    },
    {
      id: "rome-uneasy", eyebrow: "Bellum Civile", title: "脆弱的和平",
      description: "战争结束了，政治却没有真正重新开始。老兵、元老、平民与行省暂时接受你的安排，每一方都仍在等待更有利的时刻。",
      commentary: "你赢得了罗马，却还没有让罗马相信失败不等于灭亡。只要政治仍是生死之争，和平就只是下一场内战之间的停顿。",
      conditions: [],
    },
  ],
};
