import {
  FaThLarge,
  FaClipboardList,
  FaUtensils,
  FaStar,
  FaCog,
  FaCreditCard,
  FaUser,
  FaQuestionCircle,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#f7f8fc] border-r">

      <div className="p-8">

        <h2 className="text-2xl font-bold text-blue-600">
          GOODFOOD
        </h2>

      </div>

      <div className="px-6">

        <p className="text-xs text-gray-400 mb-3">
          MENU
        </p>

        <ul className="space-y-3">

          <li className="flex items-center gap-3 bg-blue-500 text-white rounded-xl p-3">
            <FaThLarge />
            Dashboard
          </li>

          <li className="flex items-center gap-3 p-3">
            <FaUtensils />
            Food Order
          </li>

          <li className="flex items-center gap-3 p-3">
            <FaClipboardList />
            Manage Menu
          </li>

          <li className="flex items-center gap-3 p-3">
            <FaStar />
            Customer Review
          </li>

        </ul>

        <p className="text-xs text-gray-400 mt-10 mb-3">
          OTHERS
        </p>

        <ul className="space-y-3">

          <li className="flex items-center gap-3 p-3">
            <FaCog />
            Settings
          </li>

          <li className="flex items-center gap-3 p-3">
            <FaCreditCard />
            Payment
          </li>

          <li className="flex items-center gap-3 p-3">
            <FaUser />
            Accounts
          </li>

          <li className="flex items-center gap-3 p-3">
            <FaQuestionCircle />
            Help
          </li>

        </ul>

      </div>

    </aside>
  );
}