export const STAT_KEYS = [
  "economy",
  "military",
  "diplomacy",
  "people",
  "stability",
  "culture",
  "ideology",
  "treasury",
  "legitimacy",
  "threat",
] as const;

export type StatKey = (typeof STAT_KEYS)[number];
export type NationState = Record<StatKey, number>;

export const STAT_LABELS: Record<StatKey, string> = {
  economy: "经济",
  military: "军事",
  diplomacy: "外交",
  people: "民心",
  stability: "朝堂",
  culture: "文化",
  ideology: "思想",
  treasury: "国库",
  legitimacy: "正统",
  threat: "外患",
};

export type Region = "中国" | "世界";
export type Difficulty = "入门" | "进阶" | "艰难" | "绝境";

export interface Character {
  name: string;
  role: string;
  stance: string;
}

export interface NarrativeVariant {
  flag: string;
  narrative: string;
  report?: string;
}

export interface Choice {
  id: string;
  text: string;
  hint: string;
  effects: Partial<NationState>;
  consequence: string;
  flags?: string[];
  nextEventId: string | null;
}

export interface GameEvent {
  id: string;
  chapter: string;
  title: string;
  narrative: string;
  speaker: string;
  report: string;
  variants?: NarrativeVariant[];
  choices: Choice[];
}

export type ConditionOperator = "gte" | "lte";

export interface StatCondition {
  stat: StatKey;
  operator: ConditionOperator;
  value: number;
}

export interface Ending {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  commentary: string;
  conditions: StatCondition[];
  requiredFlags?: string[];
}

export interface Era {
  id: string;
  name: string;
  subtitle: string;
  years: string;
  region: Region;
  civilization: string;
  difficulty: Difficulty;
  playstyle: string;
  challenges: string[];
  summary: string;
  background: string;
  ruler: string;
  motto: string;
  image: string;
  accent: string;
  initialState: NationState;
  characters: Character[];
  events: GameEvent[];
  endings: Ending[];
}

export interface DecisionRecord {
  eventId: string;
  eventTitle: string;
  choiceId: string;
  choiceText: string;
  consequence: string;
  effects: Partial<NationState>;
}

export interface GameSession {
  eraId: string;
  currentEventId: string;
  state: NationState;
  flags: string[];
  history: DecisionRecord[];
  pendingChoice: DecisionRecord | null;
  nextEventId: string | null;
  finished: boolean;
  endingId: string | null;
  updatedAt: number;
}
