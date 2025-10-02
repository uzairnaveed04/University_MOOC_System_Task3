import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

type Props = {
  title?: string;
  labels: string[];
  values: number[];
  height?: number;
};

/**
 * Generic bar chart you can reuse (e.g., GPA bands, risk counts).
 */
export default function PerformanceChart({ title = "Performance", labels, values, height = 260 }: Props) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div style={{ height }}>
        <Bar
          data={{ labels, datasets: [{ label: title, data: values }] }}
          options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }}
        />
      </div>
    </div>
  );
}
