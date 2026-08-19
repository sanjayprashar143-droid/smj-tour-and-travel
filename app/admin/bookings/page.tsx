"use client";

import { useEffect, useState } from "react";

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

  // Booking being edited
  const [editingBooking, setEditingBooking] =
    useState<Booking | null>(null);

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // =====================================================
  // FETCH BOOKINGS FROM MONGODB
  // =====================================================

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/bookings");

        const data = await response.json();

        if (data.success) {
          console.log(
            "BOOKINGS FROM DATABASE:",
            data.bookings
          );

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
              totalAmount:
                booking.totalAmount || 0,
              advanceAmount:
                booking.advanceAmount || 0,
              paymentMethod:
                booking.paymentMethod || "",
              bookingStatus:
                booking.status,
              notes: booking.message,
            }));

          setBookings(formattedBookings);
        }
      } catch (error) {
        console.error(
          "FETCH BOOKINGS ERROR:",
          error
        );
      }
    };

    fetchBookings();
  }, [setBookings]);

  // =====================================================
  // FILTER BOOKINGS
  // =====================================================

  const filteredBookings = bookings.filter(
    (booking) => {
      const search =
        searchTerm.toLowerCase();

      return (
        booking.customerName
          .toLowerCase()
          .includes(search) ||
        booking.phone
          .toLowerCase()
          .includes(search) ||
        booking.pickup
          .toLowerCase()
          .includes(search) ||
        booking.drop
          .toLowerCase()
          .includes(search) ||
        booking.vehicle
          .toLowerCase()
          .includes(search)
      );
    }
  );

  // =====================================================
  // ADD / UPDATE BOOKING
  // =====================================================

  const handleAddBooking = async (
    booking: Booking
  ) => {
    // ===================================================
    // EDIT EXISTING BOOKING
    // ===================================================

    if (editingBooking) {
      try {
        const response = await fetch(
          "/api/bookings",
          {
            method: "PUT",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              id: booking.id,

              name: booking.customerName,

              phone: booking.phone,

              pickup: booking.pickup,

              drop: booking.drop,

              date: booking.journeyDate,

              time: booking.journeyTime,

              vehicle: booking.vehicle,

              totalAmount:
                booking.totalAmount,

              advanceAmount:
                booking.advanceAmount,

              paymentMethod:
                booking.paymentMethod,

              status:
                booking.bookingStatus,

              message:
                booking.notes,
            }),
          }
        );

        const data =
          await response.json();

        if (!data.success) {
          alert(
            data.message ||
              "Failed to update booking."
          );

          return;
        }

        // Update Admin Panel
        setBookings((prev) =>
          prev.map((b) =>
            b.id === booking.id
              ? booking
              : b
          )
        );

        alert(
          "✅ Booking updated successfully!"
        );

        setEditingBooking(null);
        setIsModalOpen(false);
      } catch (error) {
        console.error(
          "UPDATE BOOKING ERROR:",
          error
        );

        alert(
          "Something went wrong while updating booking."
        );
      }

      return;
    }

    // ===================================================
    // ADD NEW BOOKING TO MONGODB
    // ===================================================

    try {
      const response = await fetch(
        "/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            name: booking.customerName,

            phone: booking.phone,

            pickup: booking.pickup,

            drop: booking.drop,

            date: booking.journeyDate,

            time: booking.journeyTime,

            vehicle: booking.vehicle,

            passengers: 1,

            totalAmount:
              booking.totalAmount,

            advanceAmount:
              booking.advanceAmount,

            paymentMethod:
              booking.paymentMethod,

            status:
              booking.bookingStatus,

            message:
              booking.notes,
          }),
        }
      );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          data.message ||
            "Failed to add booking."
        );

        return;
      }

      // =================================================
      // CONVERT MONGODB BOOKING
      // =================================================

      const savedBooking: Booking = {
        id: data.booking._id,

        customerName:
          data.booking.name,

        phone:
          data.booking.phone,

        pickup:
          data.booking.pickup,

        drop:
          data.booking.drop,

        journeyDate:
          data.booking.date,

        journeyTime:
          data.booking.time,

        vehicle:
          data.booking.vehicle,

        driver: "",

        totalAmount:
          data.booking.totalAmount || 0,

        advanceAmount:
          data.booking.advanceAmount || 0,

        paymentMethod:
          data.booking.paymentMethod || "",

        bookingStatus:
          data.booking.status,

        notes:
          data.booking.message,
      };

      // Add saved booking to Admin Panel
      setBookings((prev) => [
        savedBooking,
        ...prev,
      ]);

      alert(
        "✅ Booking added successfully!"
      );

      setIsModalOpen(false);
    } catch (error) {
      console.error(
        "ADD BOOKING ERROR:",
        error
      );

      alert(
        "Something went wrong while adding booking."
      );
    }
  };

  // =====================================================
  // EDIT BOOKING
  // =====================================================

  const handleEditBooking = (
    booking: Booking
  ) => {
    setEditingBooking(booking);
    setIsModalOpen(true);
  };

  // =====================================================
  // DELETE BOOKING
  // =====================================================

  const handleDeleteBooking = async (
    id: number
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this booking?"
      );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        "/api/bookings",
        {
          method: "DELETE",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id: id,
          }),
        }
      );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          data.message ||
            "Failed to delete booking."
        );

        return;
      }

      // Remove from Admin Panel
      setBookings((prev) =>
        prev.filter(
          (booking) =>
            booking.id !== id
        )
      );

      alert(
        "✅ Booking deleted successfully!"
      );
    } catch (error) {
      console.error(
        "DELETE BOOKING ERROR:",
        error
      );

      alert(
        "Something went wrong while deleting booking."
      );
    }
  };

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-6">
        <Topbar />

        {/* PAGE HEADER */}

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

        {/* BOOKINGS TABLE */}

        <BookingsTable
          bookings={filteredBookings}
          onEdit={handleEditBooking}
          onDelete={handleDeleteBooking}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* ADD / EDIT MODAL */}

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