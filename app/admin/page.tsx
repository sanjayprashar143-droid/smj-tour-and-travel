"use client";

import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import DashboardCards from "@/components/admin/DashboardCards";
import RecentBookings from "@/components/admin/RecentBookings";

import { useBookings } from "@/context/BookingContext";

export default function AdminDashboard() {
  const { bookings } = useBookings();

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Pending"
  ).length;

  const completedBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Completed"
  ).length;

  const totalRevenue = bookings.reduce(
    (total, booking) => total + booking.totalAmount,
    0
  );

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-6">
        <Topbar />

        <DashboardCards
          totalBookings={totalBookings}
          pendingBookings={pendingBookings}
          completedBookings={completedBookings}
          totalRevenue={totalRevenue}
        />

        <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h2>

          <p className="text-gray-500 mt-2">
            Welcome to the SMG Tour & Travels Admin Panel.
          </p>
        </div>

        <RecentBookings />
      </main>
    </div>
  );
}