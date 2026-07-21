import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function RevenueChart() {
  const chartData = {
  labels: [
    "01","02","03","04","05","06",
    "07","08","09","10","11","12"
  ],
  datasets: [
    {
      label: "Last 6 days",
      data: [9,8,8,7,10,11,9,8,8,7,10,11],
      backgroundColor: "#5566E8",
      borderRadius: 3,
      barThickness: 6,
    },
    {
      label: "Last Week",
      data: [5,9,4,8,7,5,5,9,4,8,8,5],
      backgroundColor: "#E5E7EB",
      borderRadius: 3,
      barThickness: 6,
    },
  ],
};

  const options = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      position: "bottom",
      align: "start",
    },
  },

  scales: {
    x: {
      grid: {
        display: false,
      },
    },

    y: {
      display: false,
      grid: {
        color: "#ECECEC",
        borderDash: [4, 4],
      },
    },
  },
};

  return (
    <div className="h-40 mt-4">
      <Bar data={chartData} options={options} />
    </div>
  );
}