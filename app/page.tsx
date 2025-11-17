import Link from "next/link";

const featureCards = [
  {
    title: "Wellbeing Scan",
    copy: "A 60-second checkup that reveals what your mind and body are trying to tell you—sleep, stress, hydration, and mood, all decoded instantly.",
    href: "/quiz",
    background: "bg-green-900",
    textColor: "text-white",
  },
  {
    title: "Micro Resets",
    copy: "Reset your nervous system fast. Guided 1-minute breathing and a 10-second burnout breaker help you regain clarity on demand.",
    href: "/brain-reset",
    background: "bg-yellow-500",
    textColor: "text-black",
  },
  {
    title: "Focus Mode",
    copy: "A distraction-proof 25-minute session that keeps your screen awake and your mind in flow—no more breaking your concentration.",
    href: "/study",
    background: "bg-blue-900",
    textColor: "text-white",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-16 sm:px-8">
        <header className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-indigo-100/50">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-500">
            Study Health Check
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 sm:text-5xl">
            A pocket wellbeing coach for focused students.
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Run a quick self-check, understand your study energy, and jump into
            a Pomodoro with calming reset tools so you can keep learning without
            the burnout spiral.
          </p>
        </header>
        <section className="grid gap-4 sm:grid-cols-2">
          {featureCards.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-3xl border border-slate-200 ${feature.background} p-6 shadow-sm`}
            >
              <h2 className={`mt-2 text-xl font-semibold ${feature.textColor}`}>
                {feature.href ? (
                  <Link href={feature.href} className="hover:underline">
                    {feature.title} →
                  </Link>
                ) : (
                  feature.title
                )}
              </h2>
              <p className={`mt-2 text-sm ${feature.textColor}`}>{feature.copy}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
