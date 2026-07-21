import RevenueChart from "./RevenueChart";

export default function RevenueCard({ data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between items-start">

        <div>
          <p className="text-gray-500">Revenue</p>

          <h2 className="text-4xl font-bold mt-2">
            IDR {data.revenue.toLocaleString()}
          </h2>

          <p className="text-green-500 mt-1">
            ▲ 2.1% vs last week
          </p>

          <p className="text-gray-400 text-sm mt-3">
            Sales from 1–12 Dec, 2020
          </p>
        </div>

        <button className="border border-gray-200 px-4 py-2 rounded-lg text-blue-600 text-sm">
          View Report
        </button>

      </div>

      <div className="mt-6 h-52">
        <RevenueChart />
      </div>

    </div>
  );
}