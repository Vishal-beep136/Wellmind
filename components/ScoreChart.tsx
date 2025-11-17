"use client";

import {
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

interface ScoreChartProps {
  labels: string[];
  values: number[];
  title?: string;
}

const ScoreChart = ({ labels, values, title }: ScoreChartProps) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
      {title ? (
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          {title}
        </h3>
      ) : null}
      <Radar
        data={{
          labels,
          datasets: [
            {
              label: "Balance",
              data: values,
              borderColor: "#7c3aed",
              backgroundColor: "rgba(124, 58, 237, 0.2)",
              pointBackgroundColor: "#7c3aed",
              pointBorderColor: "#fff",
              pointHoverBackgroundColor: "#fff",
              pointHoverBorderColor: "#7c3aed",
              borderWidth: 2,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
          scales: {
            r: {
              suggestedMin: 0,
              suggestedMax: 100,
              ticks: { display: false },
              grid: { color: "rgba(15, 23, 42, 0.2)" },
              angleLines: { color: "rgba(15, 23, 42, 0.1)" },
              pointLabels: {
                font: { size: 12, family: "var(--font-geist-sans, 'Inter', sans-serif)" },
                color: "#0f172a",
              },
            },
          },
        }}
      />
    </div>
  );
};

export default ScoreChart;
