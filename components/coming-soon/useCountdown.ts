"use client";

import { useSyncExternalStore } from "react";
import { LAUNCH_DATE } from "@/lib/config";

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function compute(): TimeLeft {
  const diff = Math.max(0, LAUNCH_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

// Cache the snapshot so getSnapshot stays referentially stable within a tick —
// useSyncExternalStore compares with Object.is and would loop on a fresh object.
let snapshot: TimeLeft = compute();

function getSnapshot(): TimeLeft {
  const next = compute();
  if (
    next.days === snapshot.days &&
    next.hours === snapshot.hours &&
    next.minutes === snapshot.minutes &&
    next.seconds === snapshot.seconds
  ) {
    return snapshot;
  }
  snapshot = next;
  return snapshot;
}

// null on the server (and first hydration render) so the static HTML shows a
// placeholder instead of a frozen build-time value — and no hydration mismatch.
function getServerSnapshot(): TimeLeft | null {
  return null;
}

function subscribe(onStoreChange: () => void): () => void {
  const id = setInterval(onStoreChange, 1000);
  return () => clearInterval(id);
}

/** Live countdown to LAUNCH_DATE. `null` until mounted on the client. */
export function useCountdown(): TimeLeft | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
