/** R9 event log — Neon is authoritative when signed in; localStorage is offline cache. */

import { api } from "./api";
import { mergeEvents } from "./eventsMerge";

export type EventType =
  | "entered"
  | "case_opened"
  | "warmup_started"
  | "warmup_completed"
  | "warmup_skipped"
  | "step_attempt"
  | "coach_opened"
  | "coach_message"
  | "submit"
  | "reflect"
  | "confidence"
  | "confusing"
  | "weekly_goal_set"
  | "wondering_set";

export type HeroEvent = {
  id: string;
  learner: string;
  caseId?: string;
  step?: string;
  type: EventType;
  payload?: Record<string, unknown>;
  ts: string;
};

const EVENTS_KEY = "mb_events";

let serverCache: HeroEvent[] | null = null;
let serverCacheLearner: string | null = null;

function readLocal(): HeroEvent[] {
  try {
    return JSON.parse(localStorage.getItem(EVENTS_KEY) || "[]") as HeroEvent[];
  } catch {
    return [];
  }
}

function writeLocal(events: HeroEvent[]) {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events.slice(-500)));
  window.dispatchEvent(new CustomEvent("mb-events"));
}

export { mergeEvents } from "./eventsMerge";

async function retryUnsyncedEvents(learnerId: string, remote: HeroEvent[]) {
  const remoteIds = new Set(remote.map((e) => e.id));
  const pending = readLocal().filter(
    (e) => e.learner === learnerId && !remoteIds.has(e.id),
  );
  await Promise.all(
    pending.map((event) =>
      api("/api/events", { method: "POST", json: event }).catch(() => {}),
    ),
  );
}

export async function hydrateEventsFromServer(learnerId: string): Promise<HeroEvent[]> {
  try {
    const data = await api<{ events: HeroEvent[] }>("/api/student/events");
    await retryUnsyncedEvents(learnerId, data.events || []);
    const merged = mergeEvents(readLocal(), data.events || []);
    serverCache = merged;
    serverCacheLearner = learnerId;
    writeLocal(merged);
    return merged.filter((e) => e.learner === learnerId);
  } catch {
    const local = readLocal();
    serverCache = local;
    serverCacheLearner = learnerId;
    return local.filter((e) => e.learner === learnerId);
  }
}

export function logEvent(
  partial: Omit<HeroEvent, "id" | "ts"> & { ts?: string },
): HeroEvent {
  const event: HeroEvent = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ts: partial.ts ?? new Date().toISOString(),
    learner: partial.learner,
    caseId: partial.caseId,
    step: partial.step,
    type: partial.type,
    payload: partial.payload,
  };
  const merged = mergeEvents(readLocal(), [event]);
  writeLocal(merged);
  if (serverCacheLearner === partial.learner) {
    serverCache = mergeEvents(serverCache || [], [event]);
  }
  void api("/api/events", { method: "POST", json: event }).catch(() => {});
  return event;
}

export function getEvents(learner?: string): HeroEvent[] {
  const base =
    serverCache && (!learner || serverCacheLearner === learner)
      ? serverCache
      : readLocal();
  return learner ? base.filter((e) => e.learner === learner) : base;
}

export function useEventsListener(cb: () => void) {
  window.addEventListener("mb-events", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("mb-events", cb);
    window.removeEventListener("storage", cb);
  };
}