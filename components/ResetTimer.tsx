"use client";

import { useEffect, useMemo, useState } from "react";

const TOTAL_SECONDS = 10;

const ResetTimer = () => {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const progress = useMemo(() => {
    return ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100;
  }, [secondsLeft]);

  const handleStart = () => {
    setSecondsLeft(TOTAL_SECONDS);
    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(TOTAL_SECONDS);
  };

  return (
    <div className="rounded-3xl border border-orange-100 bg-orange-50/70 p-6 text-center shadow-sm">
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange-500">
        Burnout reset · 10 seconds
      </h3>
      <p className="mb-6 text-sm text-orange-900">
        Close your eyes and stretch while the counter runs. Use it between study blocks.
      </p>
      <div className="mb-6">
        <div className="mb-3 text-4xl font-semibold text-orange-600">
          00:{secondsLeft.toString().padStart(2, "0")}
        </div>
        <div className="h-2 rounded-full bg-orange-100">
          <div
            className="h-full rounded-full bg-orange-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={handleStart}
          className="rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
        >
          Start
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-orange-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ResetTimer;
