"use client";

import BreathingCircle from "@/components/BreathingCircle";

export default function BrainResetPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
            Brain Reset
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Quickly calm your <br />
            nervous system.
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            A fast breathing guide and reset timer to steady your mind before
            you study.
          </p>
        </header>

        <BreathingCircle />
        {/* <ResetTimer /> */}
      </div>
    </main>
  );
}
