import { FaSearch, FaBell } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between h-20 px-8 border-b">

      <div className="relative w-96">

        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          placeholder="Search"
          className="w-full bg-gray-100 rounded-xl py-3 pl-11 outline-none"
        />

      </div>

      <div className="flex items-center gap-6">

        <FaBell className="text-xl" />

        <img
          src="https://i.pravatar.cc/45"
          className="rounded-full"
          alt="Profile"
        />

        <div>

          <p className="font-semibold">
            Delicious Burger
          </p>

          <p className="text-sm text-gray-500">
            Admin
          </p>

        </div>

      </div>

    </header>
  );
}