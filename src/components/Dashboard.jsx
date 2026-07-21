import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import RevenueCard from "./RevenueCard";
import OrderTimeChart from "./OrderTimeChart";
import RatingSection from "./RatingSection";
import FoodList from "./FoodList";
import OrderChart from "./OrderChart";
import { useState } from "react";
import ControlPanel from "./ControlPanel";

export default function Dashboard() {
  const [data, setData] = useState({
  revenue: 7852000,
  foodTaste: 85,
  hygiene: 92,
  packaging: 80,

  morning: 35,
  afternoon: 40,
  evening: 25,
});
  return (
    <div className="flex min-h-screen bg-white rounded-3xl overflow-hidden shadow-lg">
      <Sidebar />

      <div className="flex-1 bg-[#f5f7fb]">
        <Navbar />

        <div className="p-6">
          {/* Top Section */}
          <div className="grid grid-cols-3 gap-px">
            <div className="col-span-2">
              <RevenueCard data={data} />
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-semibold text-lg">Order Time</h3>

              <OrderTimeChart data={data} />
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-3 gap-4 mt-4">
  <RatingSection data={data} />

  <FoodList />

  <OrderChart />
</div>

<ControlPanel
  data={data}
  setData={setData}
/>
        </div>
      </div>
    </div>
  );
}