export type QuizFormData = {
  sleep: number;
  screenTime: number;
  stress: number;
  water: number;
  activity: number;
  breaks: boolean;
  fatigue: number;
  mood: number;
};

export const defaultQuizData: QuizFormData = {
  sleep: 7,
  screenTime: 5,
  stress: 2,
  water: 4,
  activity: 20,
  breaks: true,
  fatigue: 2,
  mood: 4,
};

export const calculateScore = (data: QuizFormData): number => {
  let score = 100;
  if (data.sleep < 7) score -= (7 - data.sleep) * 5;
  if (data.screenTime > 5) score -= (data.screenTime - 5) * 4;
  if (data.stress > 3) score -= data.stress * 4;
  if (!data.breaks) score -= 10;
  if (data.water < 3) score -= 5;
  if (data.fatigue > 3) score -= data.fatigue * 4;
  return Math.max(score, 0);
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export type CategoryBreakdown = {
  label: string;
  value: number;
};

export const getCategoryBreakdown = (data: QuizFormData): CategoryBreakdown[] => {
  const sleepScore = clamp((data.sleep / 8) * 100, 0, 100);

  const stressScore = clamp(100 - data.stress * 20, 0, 100);

  const activityScore = clamp((data.activity / 30) * 100, 0, 100);
  const hydrationScore = clamp((data.water / 6) * 100, 0, 100);
  const breaksScore = data.breaks ? 100 : 40;
  const physicalScore = (activityScore + hydrationScore + breaksScore) / 3;

  const moodScore = clamp((data.mood / 5) * 100, 0, 100);
  const fatigueScore = clamp(100 - (data.fatigue / 5) * 100, 0, 100);
  const moodComposite = (moodScore + fatigueScore) / 2;

  return [
    { label: "Sleep", value: Math.round(sleepScore) },
    { label: "Stress", value: Math.round(stressScore) },
    { label: "Physical", value: Math.round(physicalScore) },
    { label: "Mood", value: Math.round(moodComposite) },
  ];
};

export const getRecommendations = (
  score: number,
  data: QuizFormData,
): string[] => {
  const recs: string[] = [];
  if (score < 40)
    recs.push("You may be experiencing burnout. Take a short break.");
  if (data.sleep < 6) recs.push("Aim for at least 6–7 hours of sleep.");
  if (data.stress > 3)
    recs.push("Try a 4-7-8 breathing exercise.");
  if (data.screenTime > 6)
    recs.push("Reduce phone usage 30 minutes before sleep.");
  if (data.water < 3)
    recs.push("Drink more water during study sessions.");
  if (!recs.length)
    recs.push("Keep up the healthy habits you have in place.");
  return recs;
};

export type SerializedQuiz = Record<string, string>;

export const serializeQuizData = (data: QuizFormData): SerializedQuiz => ({
  sleep: String(data.sleep),
  screenTime: String(data.screenTime),
  stress: String(data.stress),
  water: String(data.water),
  activity: String(data.activity),
  breaks: String(data.breaks),
  fatigue: String(data.fatigue),
  mood: String(data.mood),
});

const toNumber = (value: string | null) => {
  if (value == null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export const parseQuizData = (
  searchParams: URLSearchParams,
): QuizFormData | null => {
  const sleep = toNumber(searchParams.get("sleep"));
  const screenTime = toNumber(searchParams.get("screenTime"));
  const stress = toNumber(searchParams.get("stress"));
  const water = toNumber(searchParams.get("water"));
  const activity = toNumber(searchParams.get("activity"));
  const fatigue = toNumber(searchParams.get("fatigue"));
  const mood = toNumber(searchParams.get("mood"));
  const breaks = searchParams.get("breaks");

  if (
    sleep == null ||
    screenTime == null ||
    stress == null ||
    water == null ||
    activity == null ||
    fatigue == null ||
    mood == null ||
    breaks == null
  ) {
    return null;
  }

  return {
    sleep,
    screenTime,
    stress,
    water,
    activity,
    fatigue,
    mood,
    breaks: breaks === "true",
  };
};
