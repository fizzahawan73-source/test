export default function ControlPanel({ data, setData }) {
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: Number(e.target.value),
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        Dashboard Control Panel
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        <div>
          <label>Revenue</label>
          <input
            type="number"
            name="revenue"
            value={data.revenue}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
        </div>

        <div>
          <label>Food Taste</label>
          <input
            type="number"
            name="foodTaste"
            value={data.foodTaste}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
        </div>

        <div>
          <label>Hygiene</label>
          <input
            type="number"
            name="hygiene"
            value={data.hygiene}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
        </div>

        <div>
          <label>Packaging</label>
          <input
            type="number"
            name="packaging"
            value={data.packaging}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
        </div>
        <div>
  <label>Morning Orders</label>
  <input
    type="number"
    name="morning"
    value={data.morning}
    onChange={handleChange}
    className="border rounded-lg p-2 w-full"
  />
</div>

<div>
  <label>Afternoon Orders</label>
  <input
    type="number"
    name="afternoon"
    value={data.afternoon}
    onChange={handleChange}
    className="border rounded-lg p-2 w-full"
  />
</div>

<div>
  <label>Evening Orders</label>
  <input
    type="number"
    name="evening"
    value={data.evening}
    onChange={handleChange}
    className="border rounded-lg p-2 w-full"
  />
</div>

      </div>
    </div>
  );
}