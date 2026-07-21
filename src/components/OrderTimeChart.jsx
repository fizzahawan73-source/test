import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function OrderTimeChart({ data }) {

  const chartData = {
    labels: ["Morning", "Afternoon", "Evening"],
    datasets: [
      {
        data: [
          data.morning,
          data.afternoon,
          data.evening,
        ],
        backgroundColor: [
          "#2563eb",
          "#f59e0b",
          "#10b981",
        ],
      },
    ],
  };

  return (
    <div className="h-56">
      <Doughnut data={chartData} />
    </div>
  );
}