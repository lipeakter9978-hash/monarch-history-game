import type { Choice, GameEvent, NarrativeVariant, NationState } from "@/types/game";

export const choice = (
  id: string,
  text: string,
  hint: string,
  effects: Partial<NationState>,
  consequence: string,
  nextEventId: string | null,
  flags: string[] = [],
): Choice => ({ id, text, hint, effects, consequence, nextEventId, flags });

export const event = (
  id: string,
  chapter: string,
  title: string,
  speaker: string,
  narrative: string,
  report: string,
  choices: Choice[],
  variants: NarrativeVariant[] = [],
): GameEvent => ({ id, chapter, title, speaker, narrative, report, choices, variants });
