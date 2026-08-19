"use client";

import { useEffect } from "react";

import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import DashboardCards from "@/components/admin/DashboardCards";
import RecentBookings from "@/components/admin/RecentBookings";

import { useBookings } from "@/context/BookingContext";

export default function AdminDashboard() {
  const { bookings, setBookings } = useBookings();

  // =====================================================
  // FETCH BOOKINGS FROM MONGODB
  // =====================================================

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/bookings");

        const data = await response.json();

        if (data.success) {
          const formattedBookings =
            data.bookings.map((booking: any) => ({
              id: booking._id,

              customerName: booking.name,

              phone: booking.phone,

              pickup: booking.pickup,

              drop: booking.drop,

              journeyDate: booking.date,

              journeyTime: booking.time,

              vehicle: booking.vehicle,

              driver: "",

              // PAYMENT DETAILS
              totalAmount:
                booking.totalAmount || 0,

              advanceAmount:
                booking.advanceAmount || 0,

              paymentMethod:
                booking.paymentMethod || "",

              // STATUS
              bookingStatus:
                booking.status,

              notes:
                booking.message,
            }));

          setBookings(formattedBookings);
        }
      } catch (error) {
        console.error(
          "DASHBOARD BOOKINGS ERROR:",
          error
        );
      }
    };

    fetchBookings();
  }, [setBookings]);

  // =====================================================
  // DASHBOARD STATISTICS
  // =====================================================

  const totalBookings =
    bookings.length;

  const pendingBookings =
    bookings.filter(
      (booking) =>
        booking.bookingStatus ===
        "Pending"
    ).length;

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.bookingStatus ===
        "Completed"
    ).length;

  const totalRevenue =
    bookings.reduce(
      (total, booking) =>
        total +
        (Number(booking.totalAmount) ||
          0),
      0
    );

  // =====================================================
  // DASHBOARD
  // =====================================================

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-6">
        <Topbar />

        {/* DASHBOARD CARDS */}

        <DashboardCards
          totalBookings={totalBookings}
          pendingBookings={pendingBookings}
          completedBookings={
            completedBookings
          }
          totalRevenue={totalRevenue}
        />

        {/* DASHBOARD OVERVIEW */}

        <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h2>

          <p className="text-gray-500 mt-2">
            Welcome to the SMG Tour & Travels
            Admin Panel.
          </p>
        </div>

        {/* RECENT BOOKINGS */}

        <RecentBookings />
      </main>
    </div>
  );
}