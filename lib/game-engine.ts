import type { Choice, Ending, Era, GameEvent, GameSession, NationState } from "@/types/game";
import { STAT_KEYS } from "@/types/game";

const clamp = (value: number) => Math.max(0, Math.min(100, value));

export function createSession(era: Era): GameSession {
  return {
    eraId: era.id,
    currentEventId: era.events[0].id,
    state: { ...era.initialState },
    flags: [],
    history: [],
    pendingChoice: null,
    nextEventId: null,
    finished: false,
    endingId: null,
    updatedAt: Date.now(),
  };
}

export function applyEffects(state: NationState, effects: Partial<NationState>): NationState {
  const next = { ...state };
  for (const key of STAT_KEYS) {
    next[key] = clamp(state[key] + (effects[key] ?? 0));
  }
  return next;
}

export function resolveEventNarrative(event: GameEvent, flags: string[]) {
  const variant = event.variants?.find((item) => flags.includes(item.flag));
  return {
    narrative: variant?.narrative ?? event.narrative,
    report: variant?.report ?? event.report,
  };
}

export function chooseOption(session: GameSession, event: GameEvent, choice: Choice): GameSession {
  const record = {
    eventId: event.id,
    eventTitle: event.title,
    choiceId: choice.id,
    choiceText: choice.text,
    consequence: choice.consequence,
    effects: choice.effects,
  };

  return {
    ...session,
    state: applyEffects(session.state, choice.effects),
    flags: Array.from(new Set([...session.flags, ...(choice.flags ?? [])])),
    history: [...session.history, record],
    pendingChoice: record,
    nextEventId: choice.nextEventId,
    updatedAt: Date.now(),
  };
}

function matchesEnding(ending: Ending, state: NationState, flags: string[]) {
  const statsMatch = ending.conditions.every(({ stat, operator, value }) =>
    operator === "gte" ? state[stat] >= value : state[stat] <= value,
  );
  const flagsMatch = (ending.requiredFlags ?? []).every((flag) => flags.includes(flag));
  return statsMatch && flagsMatch;
}

export function resolveEnding(era: Era, session: GameSession) {
  return era.endings.find((ending) => matchesEnding(ending, session.state, session.flags)) ?? era.endings.at(-1)!;
}

export function continueSession(era: Era, session: GameSession): GameSession {
  if (session.nextEventId) {
    return {
      ...session,
      currentEventId: session.nextEventId,
      pendingChoice: null,
      nextEventId: null,
      updatedAt: Date.now(),
    };
  }

  const ending = resolveEnding(era, session);
  return {
    ...session,
    pendingChoice: null,
    finished: true,
    endingId: ending.id,
    updatedAt: Date.now(),
  };
}

export function getEvent(era: Era, eventId: string) {
  return era.events.find((event) => event.id === eventId) ?? era.events[0];
}
