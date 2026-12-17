import { useCallback, useEffect, useRef, useState } from "react";
import type { SaveState } from "../types/user";

interface UseAutosaveOptions<T> {
  draftKey: string;
  remoteSave?: (value: T) => Promise<void>;
  delayMs?: number;
  enabled?: boolean;
}

export function useAutosave<T>({
  draftKey,
  remoteSave,
  delayMs = 2400,
  enabled = true,
}: UseAutosaveOptions<T>) {
  const [saveState, setSaveState] = useState<SaveState>("saved");
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const latestPayloadRef = useRef<T | null>(null);
  const lastHashRef = useRef<string>("");

  const flush = useCallback(
    async (value?: T) => {
      const payload = value ?? latestPayloadRef.current;
      if (!payload || !enabled) return;
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setSaveState("offline");
        return;
      }
      if (!remoteSave) {
        setSaveState("saved");
        setLastSavedAt(Date.now());
        return;
      }
      setSaveState("saving");
      try {
        await remoteSave(payload);
        setSaveState("saved");
        setLastSavedAt(Date.now());
      } catch {
        setSaveState(typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "error");
      }
    },
    [enabled, remoteSave]
  );

  const queueSave = useCallback(
    (value: T) => {
      const serialized = JSON.stringify(value);
      if (serialized === lastHashRef.current) return;
      lastHashRef.current = serialized;
      latestPayloadRef.current = value;

      try {
        localStorage.setItem(draftKey, serialized);
      } catch {
        // Ignore storage quota issues
      }

      if (!enabled) return;

      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setSaveState("offline");
        return;
      }

      setSaveState("unsaved");
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        void flush(value);
      }, delayMs);
    },
    [delayMs, draftKey, enabled, flush]
  );

  useEffect(() => {
    const onOnline = () => {
      if (saveState === "offline" && latestPayloadRef.current) {
        void flush(latestPayloadRef.current);
      }
    };
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("online", onOnline);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [flush, saveState]);

  const recoverDraft = useCallback((): T | null => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }, [draftKey]);

  return { saveState, lastSavedAt, queueSave, flushNow: flush, recoverDraft };
}
