export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-slate-900 text-white shadow-2xl">

      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-yellow-400">
          🚖 SMG Admin
        </h1>
      </div>

      {/* Menu */}
      <nav className="mt-6 px-4 space-y-2">

        {/* Dashboard */}
        <a
          href="/admin"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          📊 Dashboard
        </a>

        {/* Bookings */}
        <a
          href="/admin/bookings"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          📅 Bookings
        </a>

        {/* Driver Partners */}
        <a
          href="/admin/drivers"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          👨 Driver Partners
        </a>

        {/* Hotel Partners */}
        <a
          href="/admin/hotels"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          🏨 Hotel Partners
        </a>

        {/* Activities */}
        <a
          href="/admin/activities"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          🎯 Activities
        </a>

        {/* Tour Packages */}
        <a
          href="/admin/packages"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          📦 Tour Packages
        </a>

        {/* Customers */}
        <a
          href="/admin/customers"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          👥 Customers
        </a>

        {/* Payments */}
        <a
          href="/admin/payments"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          💰 Payments
        </a>

        {/* Reports */}
        <a
          href="/admin/reports"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          📈 Reports
        </a>

        {/* Settings */}
        <a
          href="/admin/settings"
          className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-4 py-3 transition"
        >
          ⚙️ Settings
        </a>

      </nav>

      {/* Footer */}
      <div className="absolute bottom-5 left-0 w-full px-6">
        <div className="border-t border-slate-700 pt-4 text-center text-xs text-slate-400">
          © 2026 SMG Tour & Travels ERP
        </div>
      </div>

    </aside>
  );
}