const foods = [
  {
    name: "Burger",
    orders: 120,
    image: "https://picsum.photos/60?1",
  },
  {
    name: "Pizza",
    orders: 95,
    image: "https://picsum.photos/60?2",
  },
  {
    name: "Pasta",
    orders: 80,
    image: "https://picsum.photos/60?3",
  },
];

export default function FoodList() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="font-bold text-lg mb-6">
        Most Ordered Food
      </h3>

      <div className="space-y-4">
        {foods.map((food) => (
          <div
            key={food.name}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <img
                src={food.image}
                alt={food.name}
                className="w-12 h-12 rounded-lg object-cover"
              />

              <div>
                <p className="font-semibold">{food.name}</p>
                <p className="text-sm text-gray-500">
                  {food.orders} Orders
                </p>
              </div>
            </div>

            <button className="text-blue-600 font-medium">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}