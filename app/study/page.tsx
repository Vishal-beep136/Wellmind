"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useWakeLock } from "@/hooks/useWakeLock";

const POMODORO_SECONDS = 25 * 60;

const tips = [
  "Silence notifications and turn on Do Not Disturb.",
  "Keep water nearby and take 5 deep breaths before starting.",
  "Write down the single task you are committing to for this block.",
];

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
};

export default function StudyPage() {
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_SECONDS);
  const [running, setRunning] = useState(false);
  const { status, message, request, release } = useWakeLock();

  useEffect(() => {
    if (running) {
      void request();
    } else {
      void release();
    }
  }, [running, request, release]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return POMODORO_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const progress = useMemo(() => {
    return ((POMODORO_SECONDS - secondsLeft) / POMODORO_SECONDS) * 100;
  }, [secondsLeft]);

  const handleStart = () => {
    setSecondsLeft(POMODORO_SECONDS);
    setRunning(true);
  };

  const handlePause = () => {
    setRunning(false);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(POMODORO_SECONDS);
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 to-white px-4 py-12 sm:px-8">
      <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[2fr,1fr]">
        <section className="rounded-3xl border border-indigo-100 bg-white/90 p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
            Study mode
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">25-minute focus block</h1>
          <p className="mt-2 text-sm text-slate-600">
            Keep the timer visible, breathe calmly, and avoid context switching until the gong.
          </p>

          <div className="mt-8 flex flex-col items-center gap-6">
            <div className="relative flex h-56 w-56 items-center justify-center">
              <svg className="absolute h-full w-full" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  stroke="#E0E7FF"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  stroke="#6366F1"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={339.292}
                  strokeDashoffset={339.292 - (339.292 * progress) / 100}
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <span className="text-4xl font-semibold text-slate-900">
                {formatTime(secondsLeft)}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleStart}
                className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
              >
                Start fresh block
              </button>
              <button
                type="button"
                onClick={handlePause}
                className="rounded-full border border-indigo-200 px-5 py-2 text-sm font-semibold text-indigo-600"
              >
                Pause
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700"
              >
                Reset
              </button>
            </div>

            <div className="w-full rounded-2xl bg-slate-100 p-4 text-center text-sm text-slate-600">
              <p>
                Wake lock: <span className="font-semibold text-slate-900">{status}</span>
              </p>
              {message ? <p className="mt-1 text-xs text-rose-500">{message}</p> : null}
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 text-sm text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Reset quickly
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {tips.map((tip) => (
                <li key={tip} className="text-slate-700">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-6 text-sm text-emerald-900">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Micro reset reminder
            </p>
            <p className="mt-2">
              When the timer ends, take a stretching break and run the 10-second burnout reset to
              close the loop before your next block.
            </p>
            <Link
              href="/quiz"
              className="mt-4 inline-flex items-center justify-center rounded-full border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-700"
            >
              Back to wellbeing tools
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
