"use client";

interface RecommendationCardProps {
  recommendation: string;
}

const RecommendationCard = ({ recommendation }: RecommendationCardProps) => {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 text-sm text-emerald-900 shadow-sm">
      {recommendation}
    </div>
  );
};

export default RecommendationCard;
