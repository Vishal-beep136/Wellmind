import Link from "next/link";
import RecommendationCard from "@/components/RecommendationCard";
import ScoreChart from "@/components/ScoreChart";
import {
  calculateScore,
  getCategoryBreakdown,
  getRecommendations,
  parseQuizData,
} from "@/lib/quiz";

type ResultsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const buildSearchParams = (params: {
  [key: string]: string | string[] | undefined;
}) => {
  const entries: [string, string][] = [];
  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      if (value[0] != null) entries.push([key, value[0].toString()]);
    } else if (value != null) {
      entries.push([key, value.toString()]);
    }
  });
  return new URLSearchParams(entries);
};

export default async function ResultsPage({ searchParams }: ResultsPageProps) {
  const resolvedParams = await searchParams;
  const quizData = parseQuizData(buildSearchParams(resolvedParams));
  console.log("quizData: ", quizData);

  if (!quizData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white/90 p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-900">
            No quiz data found
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Please complete the wellbeing quiz first so we can generate
            insights.
          </p>
          <Link
            href="/quiz"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
          >
            Go to quiz
          </Link>
        </div>
      </main>
    );
  }

  const score = calculateScore(quizData);
  const breakdown = getCategoryBreakdown(quizData);
  const recommendations = getRecommendations(score, quizData);

  const summary = [
    { label: "Sleep", value: `${quizData.sleep}h` },
    { label: "Screen", value: `${quizData.screenTime}h` },
    { label: "Water", value: `${quizData.water} glasses` },
    { label: "Activity", value: `${quizData.activity} min` },
    { label: "Breaks", value: quizData.breaks ? "Yes" : "No" },
    { label: "Stress", value: `${quizData.stress}/5` },
    { label: "Fatigue", value: `${quizData.fatigue}/5` },
    { label: "Mood", value: `${quizData.mood}/5` },
  ];

  return (
    <main className="min-h-screen bg-linear-to-b from-white to-slate-50 px-4 py-12 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="rounded-3xl border border-indigo-100 bg-white/90 p-8 shadow-lg shadow-indigo-100/70">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
            Insights
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            Here is the state of your study health.
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Review the breakdown, apply a recommendation, then head into focused
            study mode.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Total score
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-5xl font-semibold text-slate-900">
                {score}
              </span>
              <span className="text-sm font-medium text-slate-500">/100</span>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
              {summary.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl bg-slate-100 px-3 py-2"
                >
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {item.label}
                  </p>
                  <p className="font-semibold text-slate-900">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>

          <ScoreChart
            title="Category breakdown"
            labels={breakdown.map((item) => item.label)}
            values={breakdown.map((item) => item.value)}
          />

          <div className="flex flex-col gap-3 rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Recommendations
            </p>
            {recommendations.map((rec) => (
              <RecommendationCard key={rec} recommendation={rec} />
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
            >
              Back to home
            </Link>
            <Link
              href="/quiz"
              className="flex-1 inline-flex items-center justify-center rounded-full border border-indigo-200 px-5 py-2 text-sm font-semibold text-indigo-600"
            >
              Retake quiz
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
