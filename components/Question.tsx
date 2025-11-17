"use client";

import { ReactNode } from "react";

interface QuestionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

const Question = ({ title, description, children }: QuestionProps) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur-sm">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {description ? (
          <p className="text-sm text-slate-500">{description}</p>
        ) : null}
      </div>
      <div className="space-y-2">{children}</div>
    </section>
  );
};

export default Question;
