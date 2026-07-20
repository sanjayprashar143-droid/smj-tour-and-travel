import { Search, Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="bg-white rounded-2xl shadow-md px-6 py-4 mb-6 flex items-center justify-between">

      {/* Left */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-xs text-gray-500 mt-1">
          Welcome back, Admin 👋
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {/* Search */}
        <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-60">
          <Search size={16} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 w-full text-sm"
          />
        </div>

        {/* New Booking */}
        <button className="bg-yellow-400 hover:bg-yellow-500 transition-all px-4 py-2 rounded-lg font-medium">
          + Booking
        </button>

        {/* Notification */}
        <div className="relative p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          <Bell size={20} />

          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center">
            5
          </span>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-2">

          <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold">
            S
          </div>

          <div>
            <p className="text-sm font-semibold">
              Sanjay
            </p>

            <p className="text-[11px] text-gray-500">
              Admin
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}