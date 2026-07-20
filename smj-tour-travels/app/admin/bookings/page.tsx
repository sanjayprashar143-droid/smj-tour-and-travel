"use client";

import { useState } from "react";

import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import BookingsTable from "@/components/admin/BookingsTable";
import AddBookingModal from "@/components/admin/AddBookingModal";

import { useBookings } from "@/context/BookingContext";
import { Booking } from "@/types/booking";

export default function BookingsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Shared Bookings Context
  const { bookings, setBookings } = useBookings();

  const [editingBooking, setEditingBooking] =
    useState<Booking | null>(null);

  const [searchTerm, setSearchTerm] = useState("");

  // Filtered Bookings
  const filteredBookings = bookings.filter((booking) => {
    const search = searchTerm.toLowerCase();

    return (
      booking.customerName.toLowerCase().includes(search) ||
      booking.phone.toLowerCase().includes(search) ||
      booking.pickup.toLowerCase().includes(search) ||
      booking.drop.toLowerCase().includes(search) ||
      booking.vehicle.toLowerCase().includes(search)
    );
  });

  // Add / Update Booking
  const handleAddBooking = (booking: Booking) => {
    if (editingBooking) {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === booking.id ? booking : b
        )
      );

      setEditingBooking(null);
    } else {
      setBookings((prev) => [booking, ...prev]);
    }

    setIsModalOpen(false);
  };

  // Edit Booking
  const handleEditBooking = (booking: Booking) => {
    setEditingBooking(booking);
    setIsModalOpen(true);
  };

  // Delete Booking
  const handleDeleteBooking = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    setBookings((prev) =>
      prev.filter((booking) => booking.id !== id)
    );
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-6">
        <Topbar />

        <div className="bg-white rounded-2xl shadow-md p-6 mt-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Booking Management
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all customer bookings.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingBooking(null);
              setIsModalOpen(true);
            }}
            className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-xl font-semibold"
          >
            + Add Booking
          </button>
        </div>

        <BookingsTable
          bookings={filteredBookings}
          onEdit={handleEditBooking}
          onDelete={handleDeleteBooking}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <AddBookingModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingBooking(null);
          }}
          onSave={handleAddBooking}
          editingBooking={editingBooking}
        />
      </main>
    </div>
  );
}