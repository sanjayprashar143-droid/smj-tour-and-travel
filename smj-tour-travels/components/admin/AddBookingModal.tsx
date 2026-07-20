"use client";

import { useEffect, useState } from "react";
import { Booking } from "@/types/booking";

type AddBookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (booking: Booking) => void;

  // Edit Mode
  editingBooking?: Booking | null;
};

export default function AddBookingModal({
  isOpen,
  onClose,
  onSave,
  editingBooking,
}: AddBookingModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [journeyTime, setJourneyTime] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [driver, setDriver] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [advanceAmount, setAdvanceAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [bookingStatus, setBookingStatus] = useState("Pending");
  const [notes, setNotes] = useState("");
  const [vehicleSpecific, setVehicleSpecific] = useState("");

  // Load booking while editing
  useEffect(() => {
    if (editingBooking) {
      setCustomerName(editingBooking.customerName);
      setPhone(editingBooking.phone);
      setPickup(editingBooking.pickup);
      setDrop(editingBooking.drop);
      setJourneyDate(editingBooking.journeyDate);
      setJourneyTime(editingBooking.journeyTime);
      setVehicle(editingBooking.vehicle);
      setDriver(editingBooking.driver);
      setTotalAmount(String(editingBooking.totalAmount));
      setAdvanceAmount(String(editingBooking.advanceAmount));
      setPaymentMethod(editingBooking.paymentMethod);
      setBookingStatus(editingBooking.bookingStatus);
      setNotes(editingBooking.notes);
    }
  }, [editingBooking]);

  if (!isOpen) return null;

  const handleSave = () => {
    const booking: Booking = {
      id: editingBooking ? editingBooking.id : Date.now(),

      customerName,
      phone,
      pickup,
      drop,
      journeyDate,
      journeyTime,

      vehicle:
        vehicle === "Other"
          ? vehicleSpecific
          : vehicle,

      driver,

      totalAmount: Number(totalAmount),
      advanceAmount: Number(advanceAmount),

      paymentMethod,
      bookingStatus,
      notes,
    };

    onSave(booking);

    setCustomerName("");
    setPhone("");
    setPickup("");
    setDrop("");
    setJourneyDate("");
    setJourneyTime("");
    setVehicle("");
    setVehicleSpecific("");
    setDriver("");
    setTotalAmount("");
    setAdvanceAmount("");
    setPaymentMethod("");
    setBookingStatus("Pending");
    setNotes("");

    onClose();
  };
    return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl p-8 max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
            {editingBooking ? "✏️ Edit Booking" : "🚖 Add New Booking"}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl hover:text-red-500"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Customer Name */}
          <div>
            <label className="font-medium">Customer Name</label>

            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter customer name"
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="font-medium">Phone Number</label>

            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9876543210"
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Pickup */}
          <div>
            <label className="font-medium">Pickup Location</label>

            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Pickup Location"
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Drop */}
          <div>
            <label className="font-medium">Drop Location</label>

            <input
              type="text"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              placeholder="Drop Location"
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Journey Date */}
          <div>
            <label className="font-medium">Journey Date</label>

            <input
              type="date"
              value={journeyDate}
              onChange={(e) => setJourneyDate(e.target.value)}
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Journey Time */}
          <div>
            <label className="font-medium">Journey Time</label>

            <input
              type="time"
              value={journeyTime}
              onChange={(e) => setJourneyTime(e.target.value)}
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>
                    {/* Vehicle */}
          <div>
            <label className="font-medium">Vehicle</label>

            <select
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="mt-2 w-full border rounded-lg p-3"
            >
              <option value="">Select Vehicle</option>
              <option>Swift Dzire</option>
              <option>Etios</option>
              <option>Ertiga</option>
              <option>Innova</option>
              <option>Innova Crysta</option>
              <option>Kia Carens</option>
              <option>Tempo Traveller</option>
              <option>Force Urbania</option>
              <option>Luxury Car</option>
              <option>Other</option>
            </select>

            {vehicle === "Other" && (
              <input
                type="text"
                value={vehicleSpecific}
                onChange={(e) => setVehicleSpecific(e.target.value)}
                placeholder="Enter Vehicle Name"
                className="mt-3 w-full border rounded-lg p-3"
              />
            )}
          </div>

          {/* Driver */}
          <div>
            <label className="font-medium">Driver</label>

            <select
              value={driver}
              onChange={(e) => setDriver(e.target.value)}
              className="mt-2 w-full border rounded-lg p-3"
            >
              <option value="">Select Driver</option>
              <option>Rajesh</option>
              <option>Suresh</option>
              <option>Manoj</option>
            </select>
          </div>

          {/* Total Amount */}
          <div>
            <label className="font-medium">Total Amount</label>

            <input
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              placeholder="6500"
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Advance Amount */}
          <div>
            <label className="font-medium">Advance Amount</label>

            <input
              type="number"
              value={advanceAmount}
              onChange={(e) => setAdvanceAmount(e.target.value)}
              placeholder="2000"
              className="mt-2 w-full border rounded-lg p-3"
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="font-medium">Payment Method</label>

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mt-2 w-full border rounded-lg p-3"
            >
              <option value="">Select Payment</option>
              <option>Cash</option>
              <option>UPI</option>
              <option>Bank Transfer</option>
              <option>Credit Card</option>
            </select>
          </div>

          {/* Booking Status */}
          <div>
            <label className="font-medium">Booking Status</label>

            <select
              value={bookingStatus}
              onChange={(e) => setBookingStatus(e.target.value)}
              className="mt-2 w-full border rounded-lg p-3"
            >
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>

        </div>
                {/* Notes */}
        <div className="mt-6">
          <label className="font-medium">Special Notes</label>

          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write notes here..."
            className="mt-2 w-full border rounded-lg p-3"
          />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-3 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 rounded-lg font-semibold"
          >
            {editingBooking ? "Update Booking" : "Save Booking"}
          </button>
        </div>

      </div>
    </div>
  );
}