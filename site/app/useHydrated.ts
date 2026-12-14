"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const ready = () => true;
const waiting = () => false;

// Exported HTML arrives before its React handlers. Enable JS-only controls
// once the browser has attached those handlers.
export function useHydrated() {
  return useSyncExternalStore(subscribe, ready, waiting);
}
