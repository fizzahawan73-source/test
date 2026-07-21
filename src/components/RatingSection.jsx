export default function RatingSection({data}) {
  const ratings = [
  {
    title: "Food Taste",
    value: data.foodTaste,
    color: "bg-orange-500",
  },
  {
    title: "Hygiene",
    value: data.hygiene,
    color: "bg-blue-500",
  },
  {
    title: "Packaging",
    value: data.packaging,
    color: "bg-green-500",
  },
];

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="font-bold text-lg mb-6">Rating</h3>

      <div className="space-y-5">
        {ratings.map((item) => (
          <div key={item.title}>
            <div className="flex justify-between mb-2">
              <span>{item.title}</span>
              <span>{item.value}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`${item.color} h-3 rounded-full`}
                style={{ width: `${item.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}