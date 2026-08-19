"use client";

import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  Car,
  Users,
  MessageSquare,
} from "lucide-react";

export default function TaxiBooking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pickup: "",
    drop: "",
    date: "",
    time: "",
    vehicle: "",
    otherVehicle: "",
    passengers: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const bookTaxi = async () => {
  if (
    !form.name ||
    !form.phone ||
    !form.pickup ||
    !form.drop ||
    !form.date ||
    !form.time ||
    !form.vehicle
  ) {
    alert("Please fill all required fields.");
    return;
  }

  try {
    const selectedVehicle =
      form.vehicle === "Other"
        ? form.otherVehicle
        : form.vehicle;

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        vehicle: selectedVehicle,
      }),
    });

    const result = await response.json();

    if (result.success) {
      alert("🎉 Booking submitted successfully!");

      setForm({
        name: "",
        phone: "",
        email: "",
        pickup: "",
        drop: "",
        date: "",
        time: "",
        vehicle: "",
        otherVehicle: "",
        passengers: "",
        message: "",
      });
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }
};
  
  return (
    <section
      id="booking"
      className="py-20 bg-gradient-to-br from-yellow-50 via-white to-blue-50"
    >
      <div className="max-w-6xl mx-auto px-5">

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Book Your Taxi
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Quick, Safe & Comfortable taxi booking across
            Kullu, Manali, Manikaran, Lahaul and Kaza.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Full Name *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <User size={18} className="text-gray-500" />

    <input
      type="text"
      name="name"
      value={form.name}
      onChange={handleChange}
      placeholder="Enter your full name"
      className="w-full p-3 outline-none"
    />
  </div>
</div>

{/* Mobile */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Mobile Number *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <Phone size={18} className="text-gray-500" />

    <input
      type="tel"
      name="phone"
      value={form.phone}
      onChange={handleChange}
      placeholder="Enter mobile number"
      className="w-full p-3 outline-none"
    />
  </div>
</div>

{/* Email */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Email (Optional)
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <Mail size={18} className="text-gray-500" />

    <input
      type="email"
      name="email"
      value={form.email}
      onChange={handleChange}
      placeholder="Enter your email"
      className="w-full p-3 outline-none"
    />
  </div>
</div>

{/* Passengers */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Passengers
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <Users size={18} className="text-gray-500" />

    <input
      type="number"
      min="1"
      name="passengers"
      value={form.passengers}
      onChange={handleChange}
      placeholder="No. of Passengers"
      className="w-full p-3 outline-none"
    />
  </div>
</div>
{/* Pickup */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Pickup Location *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <MapPin size={18} className="text-gray-500" />

    <input
      type="text"
      name="pickup"
      value={form.pickup}
      onChange={handleChange}
      placeholder="Enter pickup location"
      className="w-full p-3 outline-none"
    />
  </div>
</div>

{/* Drop */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Drop Location *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <MapPin size={18} className="text-gray-500" />

    <input
      type="text"
      name="drop"
      value={form.drop}
      onChange={handleChange}
      placeholder="Enter drop location"
      className="w-full p-3 outline-none"
    />
  </div>
</div>

{/* Journey Date */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Journey Date *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <Calendar size={18} className="text-gray-500" />

    <input
      type="date"
      name="date"
      value={form.date}
      onChange={handleChange}
      className="w-full p-3 outline-none"
    />
  </div>
</div>

{/* Pickup Time */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Pickup Time *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <Clock size={18} className="text-gray-500" />

    <input
      type="time"
      name="time"
      value={form.time}
      onChange={handleChange}
      className="w-full p-3 outline-none"
    />
  </div>
</div>
{/* Vehicle Type */}
<div>
  <label className="mb-2 block font-medium text-gray-700">
    Vehicle Type *
  </label>

  <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-blue-500">
    <Car size={18} className="text-gray-500" />

    <select
      name="vehicle"
      value={form.vehicle}
      onChange={handleChange}
      className="w-full bg-transparent p-3 outline-none"
    >
      <option value="">Select Vehicle</option>
      <option value="Sedan">Sedan</option>
      <option value="SUV">SUV</option>
      <option value="Innova Crysta">Innova Crysta</option>
      <option value="Tempo Traveller">Tempo Traveller</option>
      <option value="Mini Bus">Mini Bus</option>
      <option value="Luxury Car">Luxury Car</option>
      <option value="Other">Other Vehicle</option>
    </select>
  </div>
</div>

{/* Other Vehicle */}
<div>
  {form.vehicle === "Other" ? (
    <>
      <label className="mb-2 block font-medium text-gray-700">
        Specify Vehicle
      </label>

      <input
        type="text"
        name="otherVehicle"
        value={form.otherVehicle}
        onChange={handleChange}
        placeholder="Enter vehicle name"
        className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-blue-500"
      />
    </>
  ) : (
    <div></div>
  )}
</div>

{/* Special Request */}
<div className="md:col-span-2">
  <label className="mb-2 block font-medium text-gray-700">
    Special Request
  </label>

  <div className="flex rounded-xl border border-gray-300 px-4 pt-3 focus-within:border-blue-500">
    <MessageSquare size={18} className="mt-1 text-gray-500" />

    <textarea
      name="message"
      value={form.message}
      onChange={handleChange}
      rows={4}
      placeholder="Write any special request..."
      className="w-full resize-none p-2 outline-none"
    />
  </div>
</div>

{/* Book Button */}
<div className="md:col-span-2 mt-4">
  <button
    type="button"
    onClick={bookTaxi}
    className="w-full rounded-xl bg-green-600 py-4 text-lg font-semibold text-white transition duration-300 hover:bg-green-700"
  >
    🚖 Submit Booking
  </button>

  <p className="mt-4 text-center text-sm text-gray-500">
    Instant confirmation • Trusted Local Drivers • Available 24×7
  </p>
</div>

      </div>
    </div>
  </div>
</section>
);
}