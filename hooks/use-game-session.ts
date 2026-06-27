"use client";

import { useCallback, useEffect, useState } from "react";
import type { Choice, Era, GameEvent, GameSession } from "@/types/game";
import { chooseOption, continueSession, createSession } from "@/lib/game-engine";

const storageKey = (eraId: string) => `chronicle-of-crowns:${eraId}`;

function readSession(era: Era) {
  try {
    const raw = window.localStorage.getItem(storageKey(era.id));
    if (!raw) return createSession(era);
    const parsed = JSON.parse(raw) as GameSession;
    return parsed.eraId === era.id ? parsed : createSession(era);
  } catch {
    return createSession(era);
  }
}

export function useGameSession(era: Era) {
  const [session, setSession] = useState<GameSession | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setSession(readSession(era)), 0);
    return () => window.clearTimeout(timer);
  }, [era]);

  const persist = useCallback((next: GameSession) => {
    window.localStorage.setItem(storageKey(era.id), JSON.stringify(next));
    setSession(next);
    return next;
  }, [era.id]);

  const choose = useCallback((event: GameEvent, option: Choice) => {
    if (!session || session.pendingChoice || session.finished) return null;
    return persist(chooseOption(session, event, option));
  }, [persist, session]);

  const advance = useCallback(() => {
    if (!session?.pendingChoice) return null;
    return persist(continueSession(era, session));
  }, [era, persist, session]);

  const restart = useCallback(() => persist(createSession(era)), [era, persist]);

  return { session, choose, advance, restart };
}
