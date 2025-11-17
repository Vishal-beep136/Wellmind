"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Question from "@/components/Question";
import { QuizFormData, defaultQuizData, serializeQuizData } from "@/lib/quiz";

type QuizQuestionConfig = {
  key: keyof QuizFormData;
  title: string;
  description: string;
  type: "range" | "toggle";
  min?: number;
  max?: number;
  step?: number;
  formatter: (value: QuizFormData[keyof QuizFormData]) => string;
};

const quizSteps: QuizQuestionConfig[] = [
  {
    key: "sleep",
    title: "Sleep hours",
    description: "Average nightly sleep",
    type: "range",
    min: 0,
    max: 10,
    step: 0.5,
    formatter: (value) => `${Number(value).toFixed(1)}h`,
  },
  {
    key: "screenTime",
    title: "Daily screen time",
    description: "Hours of non-essential screen time",
    type: "range",
    min: 0,
    max: 12,
    step: 0.5,
    formatter: (value) => `${Number(value).toFixed(1)}h`,
  },
  {
    key: "stress",
    title: "Stress level",
    description: "1 = calm · 5 = overwhelmed",
    type: "range",
    min: 1,
    max: 5,
    formatter: (value) => `${value}`,
  },
  {
    key: "water",
    title: "Hydration",
    description: "Glasses of water per day",
    type: "range",
    min: 0,
    max: 10,
    formatter: (value) => `${value}`,
  },
  {
    key: "activity",
    title: "Physical activity",
    description: "Minutes of movement per day",
    type: "range",
    min: 0,
    max: 120,
    step: 5,
    formatter: (value) => `${value}m`,
  },
  {
    key: "breaks",
    title: "Study breaks",
    description: "Do you take a 5-minute break every hour?",
    type: "toggle",
    formatter: (value) => (value ? "Yes" : "Not really"),
  },
  {
    key: "fatigue",
    title: "Fatigue",
    description: "1 = energetic · 5 = exhausted",
    type: "range",
    min: 1,
    max: 5,
    formatter: (value) => `${value}`,
  },
  {
    key: "mood",
    title: "Mood",
    description: "1 = low · 5 = positive",
    type: "range",
    min: 1,
    max: 5,
    formatter: (value) => `${value}`,
  },
];

export default function QuizPage() {
  const [data, setData] = useState(defaultQuizData);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const router = useRouter();
  // const { level: motionLevel, intensity, supported: motionSupported, granted, requestAccess } =
  //   useMotion();
  // const { level: lighting, supported: lightSupported, illuminance, error: lightError } =
  //   useAmbientLight();

  const totalSteps = quizSteps.length;
  const currentQuestion = quizSteps[currentQuestionIndex];
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalSteps - 1;
  const progressPercent = ((currentQuestionIndex + 1) / totalSteps) * 100;

  const updateAnswer = <K extends keyof QuizFormData>(
    key: K,
    value: QuizFormData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handleComplete = () => {
    const params = new URLSearchParams(serializeQuizData(data));
    router.push(`/results?${params.toString()}`);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleComplete();
      return;
    }
    setDirection("forward");
    setCurrentQuestionIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const handlePrevious = () => {
    if (isFirstQuestion) return;
    setDirection("backward");
    setCurrentQuestionIndex((prev) => Math.max(prev - 1, 0));
  };

  const renderControl = () => {
    const currentValue = data[currentQuestion.key];

    if (currentQuestion.type === "range") {
      return (
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={currentQuestion.min}
            max={currentQuestion.max}
            step={currentQuestion.step ?? 1}
            value={Number(currentValue)}
            onChange={(event) =>
              updateAnswer(
                currentQuestion.key,
                Number(event.target.value) as QuizFormData[keyof QuizFormData]
              )
            }
            className="range-thumb flex-1"
          />
          <span className="w-16 text-right text-sm font-semibold text-slate-700">
            {currentQuestion.formatter(currentValue)}
          </span>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3">
        <span className="text-sm font-medium text-slate-700">
          {currentQuestion.formatter(currentValue)}
        </span>
        <button
          type="button"
          onClick={() =>
            updateAnswer(
              currentQuestion.key,
              !(currentValue as boolean) as QuizFormData[keyof QuizFormData]
            )
          }
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          Toggle
        </button>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-500">
            Wellbeing Quiz
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Check your study wellbeing.
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Adjust the sliders to see how small habit shifts change your overall
            score.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-indigo-100 bg-white/80 p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
                <span>Step {currentQuestionIndex + 1}</span>
                <span>{totalSteps} total</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Question {currentQuestionIndex + 1} of {totalSteps}
              </p>
            </div>

            <div
              key={currentQuestion.key}
              className={`question-step ${
                direction === "forward" ? "slide-forward" : "slide-backward"
              }`}
            >
              <Question
                title={currentQuestion.title}
                description={currentQuestion.description}
              >
                {renderControl()}
              </Question>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={isFirstQuestion}
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-400/50"
              >
                {isLastQuestion ? "See results" : "Next question"}
              </button>
            </div>
          </div>

          {/* <aside className="space-y-6">
            <div className="rounded-3xl border border-emerald-100 bg-white/90 p-6 text-sm text-slate-600">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
                Environment scan
              </p>
              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Restlessness level</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {motionSupported ? motionLevel : "Unsupported"}
                  </p>
                  {motionSupported ? (
                    <p className="text-xs text-slate-500">Intensity: {intensity.toFixed(1)} m/s²</p>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Motion sensors not available on this device.
                    </p>
                  )}
                  {motionSupported && !granted ? (
                    <button
                      type="button"
                      onClick={() => void requestAccess()}
                      className="mt-2 rounded-full border border-emerald-200 px-4 py-1 text-xs font-semibold text-emerald-700"
                    >
                      Enable motion sensing
                    </button>
                  ) : null}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Lighting</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {lightSupported ? lighting : "Unsupported"}
                  </p>
                  {lightSupported ? (
                    <p className="text-xs text-slate-500">
                      {illuminance ? `${Math.round(illuminance)} lux` : "Calibrating sensor..."}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500">
                      {lightError ?? "Ambient light sensor is not available."}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside> */}
        </section>
      </div>
    </main>
  );
}
