"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type WakeLockStatus = "idle" | "active" | "unsupported" | "error";

export const useWakeLock = () => {
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const resumeRef = useRef(false);
  const [status, setStatus] = useState<WakeLockStatus>(() =>
    typeof navigator !== "undefined" && "wakeLock" in navigator
      ? "idle"
      : "unsupported",
  );
  const [message, setMessage] = useState<string | null>(null);

  const request = useCallback(async () => {
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) {
      setStatus("unsupported");
      return false;
    }
    try {
      wakeLockRef.current = await navigator.wakeLock.request("screen");
      wakeLockRef.current.addEventListener("release", () => {
        resumeRef.current = false;
        setStatus("idle");
      });
      resumeRef.current = true;
      setStatus("active");
      setMessage(null);
      return true;
    } catch (error) {
      setStatus("error");
      setMessage((error as Error).message);
      return false;
    }
  }, []);

  const release = useCallback(async () => {
    try {
      await wakeLockRef.current?.release();
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      wakeLockRef.current = null;
      resumeRef.current = false;
      setStatus((prev) => (prev === "unsupported" ? prev : "idle"));
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const handleVisibility = () => {
      if (
        document.visibilityState === "visible" &&
        resumeRef.current &&
        wakeLockRef.current == null
      ) {
        request();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [request]);

  useEffect(() => {
    return () => {
      wakeLockRef.current?.release().catch(() => undefined);
    };
  }, []);

  return {
    status,
    message,
    request,
    release,
  };
};
