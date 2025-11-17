"use client";

import { useEffect, useState } from "react";

const BREATH_PHASES = ["Inhale", "Hold", "Exhale"] as const;

const BreathingCircle = () => {
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % BREATH_PHASES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-3xl border border-indigo-100 bg-indigo-50/60 p-6 text-center shadow-sm">
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-500">
        Micro reset · 1 minute
      </h3>
      <p className="mb-6 text-sm text-indigo-900">
        Follow the circle: 4s inhale · 4s hold · 4s exhale. Repeat five times to reset.
      </p>
      <div className="relative mx-auto flex h-48 w-48 items-center justify-center">
        <div className="breathing-circle h-full w-full rounded-full bg-indigo-200/60" aria-hidden />
        <span className="absolute text-lg font-semibold text-indigo-700">
          {BREATH_PHASES[phaseIndex]}
        </span>
      </div>
    </div>
  );
};

export default BreathingCircle;
