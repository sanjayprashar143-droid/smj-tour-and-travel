"use client";

import { useState } from "react";

export default function Hero() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    drop: "",
    date: "",
    time: "",
    vehicle: "",
  });

  const [loading, setLoading] = useState(false);

  // Success popup
  const [showSuccess, setShowSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  // =====================================================
  // HANDLE INPUT CHANGE
  // =====================================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================================
  // SUBMIT BOOKING
  // =====================================================

  const handleBooking = async () => {
    if (
      !form.name ||
      !form.phone ||
      !form.pickup ||
      !form.drop ||
      !form.date ||
      !form.time ||
      !form.vehicle
    ) {
      alert("Please fill all booking details.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/bookings", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: "",
          pickup: form.pickup,
          drop: form.drop,
          date: form.date,
          time: form.time,
          vehicle: form.vehicle,
          passengers: 1,
          message: "",
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Save Booking ID
        setBookingId(result.booking.bookingId);

        // Show success popup
        setShowSuccess(true);

        // Clear form
        setForm({
          name: "",
          phone: "",
          pickup: "",
          drop: "",
          date: "",
          time: "",
          vehicle: "",
        });
      } else {
        alert(
          result.message ||
            "Failed to submit booking."
        );
      }
    } catch (error) {
      console.error(
        "HERO BOOKING ERROR:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/images/hero-premium.jpg')",
      }}
    >
      {/* ================================================= */}
      {/* DARK OVERLAY */}
      {/* ================================================= */}

      <div className="absolute inset-0 bg-black/45"></div>

      {/* ================================================= */}
      {/* LEFT HERO CONTENT */}
      {/* ================================================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        <div className="min-h-screen flex items-center">

          {/* LEFT CONTENT */}

          <div className="max-w-3xl pt-24">

            {/* ================================================= */}
            {/* RATING */}
            {/* ================================================= */}

            <span className="inline-flex items-center gap-2 bg-yellow-400 text-black font-semibold px-5 py-2 rounded-full shadow-lg">
              ⭐ Rated 4.9 by Happy Travelers
            </span>

            {/* ================================================= */}
            {/* MAIN HEADING */}
            {/* ================================================= */}

            <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold text-white leading-tight">

              Explore

              <span className="text-yellow-400">
                {" "}Kullu Valley{" "}
              </span>

              <br />

              & Beyond

            </h1>

            {/* ================================================= */}
            {/* DESCRIPTION */}
            {/* ================================================= */}

            <p className="mt-8 text-lg lg:text-xl text-gray-200 leading-9 max-w-xl">
              Premium Taxi Service, Airport Transfers,
              Local Sightseeing and Customized Himachal
              Tour Packages covering Kullu, Manali, Kasol,
              Manikaran, Sissu, Atal Tunnel, Lahaul &
              Spiti Valley.
            </p>

            {/* ================================================= */}
            {/* BUTTONS */}
            {/* ================================================= */}

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="#booking"
                className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-full font-bold text-lg transition hover:scale-105 shadow-xl"
              >
                🚖 Book Taxi
              </a>

              <a
                href="tel:+919805635580"
                className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-bold text-lg transition"
              >
                📞 Call Now
              </a>

            </div>

            {/* ================================================= */}
            {/* STATS */}
            {/* ================================================= */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

              {/* Trips */}

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">

                <h3 className="text-3xl font-bold text-yellow-400">
                  5000+
                </h3>

                <p className="text-white mt-2">
                  Trips
                </p>

              </div>

              {/* Happy Clients */}

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">

                <h3 className="text-3xl font-bold text-yellow-400">
                  2000+
                </h3>

                <p className="text-white mt-2">
                  Happy Clients
                </p>

              </div>

              {/* Support */}

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">

                <h3 className="text-3xl font-bold text-yellow-400">
                  24×7
                </h3>

                <p className="text-white mt-2">
                  Support
                </p>

              </div>

              {/* Google Rating */}

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">

                <h3 className="text-3xl font-bold text-yellow-400">
                  4.9★
                </h3>

                <p className="text-white mt-2">
                  Google Rating
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* RIGHT SIDE BOOKING CARD */}
      {/* ================================================= */}

      <div
        className="
          hidden
          lg:block
          absolute
          right-[2in]
          top-1/2
          -translate-y-1/2
          z-20
          w-[500px]
        "
      >

        <div
          className="
            bg-white/15
            backdrop-blur-2xl
            rounded-3xl
            p-8
            border
            border-white/20
            shadow-2xl
          "
        >

          {/* Heading */}

          <h2 className="text-3xl font-bold text-white mb-6">
            Book Your Taxi
          </h2>

          {/* ================================================= */}
          {/* CUSTOMER NAME */}
          {/* ================================================= */}

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Customer Name"
            className="
              w-full
              p-4
              rounded-xl
              mb-4
              bg-white/80
              outline-none
            "
          />

          {/* ================================================= */}
          {/* MOBILE NUMBER */}
          {/* ================================================= */}

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="
              w-full
              p-4
              rounded-xl
              mb-4
              bg-white/80
              outline-none
            "
          />

          {/* ================================================= */}
          {/* PICKUP */}
          {/* ================================================= */}

          <input
            type="text"
            name="pickup"
            value={form.pickup}
            onChange={handleChange}
            placeholder="Pickup Location"
            className="
              w-full
              p-4
              rounded-xl
              mb-4
              bg-white/80
              outline-none
            "
          />

          {/* ================================================= */}
          {/* DROP */}
          {/* ================================================= */}

          <input
            type="text"
            name="drop"
            value={form.drop}
            onChange={handleChange}
            placeholder="Drop Location"
            className="
              w-full
              p-4
              rounded-xl
              mb-4
              bg-white/80
              outline-none
            "
          />

          {/* ================================================= */}
          {/* DATE */}
          {/* ================================================= */}

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="
              w-full
              p-4
              rounded-xl
              mb-4
              bg-white/80
              outline-none
            "
          />

          {/* ================================================= */}
          {/* TIME */}
          {/* ================================================= */}

          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="
              w-full
              p-4
              rounded-xl
              mb-4
              bg-white/80
              outline-none
            "
          />

          {/* ================================================= */}
          {/* VEHICLE */}
          {/* ================================================= */}

          <select
            name="vehicle"
            value={form.vehicle}
            onChange={handleChange}
            className="
              w-full
              p-4
              rounded-xl
              mb-6
              bg-white/80
              outline-none
            "
          >

            <option value="">
              Select Vehicle
            </option>

            <option value="Swift Dzire">
              Swift Dzire
            </option>

            <option value="Ertiga">
              Ertiga
            </option>

            <option value="Innova Crysta">
              Innova Crysta
            </option>

            <option value="Scorpio">
              Scorpio
            </option>

            <option value="Tempo Traveller">
              Tempo Traveller
            </option>

            <option value="Luxury Car">
              Luxury Car
            </option>

          </select>

          {/* ================================================= */}
          {/* SUBMIT BUTTON */}
          {/* ================================================= */}

          <button
            type="button"
            onClick={handleBooking}
            disabled={loading}
            className="
              w-full
              bg-yellow-400
              hover:bg-yellow-300
              disabled:bg-gray-400
              text-black
              font-bold
              py-4
              rounded-xl
              transition
            "
          >
            {loading
              ? "Submitting..."
              : "🚖 Submit Booking"}
          </button>

          <p className="text-white/80 text-sm text-center mt-4">
            Your booking will be securely saved.
          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* SUCCESS POPUP */}
      {/* ================================================= */}

      {showSuccess && (

        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/60
            backdrop-blur-sm
            px-4
          "
        >

          <div
            className="
              bg-white
              w-full
              max-w-md
              rounded-3xl
              shadow-2xl
              p-8
              text-center
            "
          >

            {/* Success Icon */}

            <div
              className="
                mx-auto
                flex
                items-center
                justify-center
                w-20
                h-20
                rounded-full
                bg-green-100
              "
            >
              <span className="text-5xl">
                ✓
              </span>
            </div>

            {/* Heading */}

            <h2 className="text-3xl font-bold text-gray-900 mt-6">
              Booking Submitted!
            </h2>

            <p className="text-gray-500 mt-3">
              Your booking request has been
              successfully received.
            </p>

            {/* Booking ID */}

            <div
              className="
                mt-6
                bg-gray-100
                rounded-2xl
                p-4
              "
            >

              <p className="text-sm text-gray-500">
                Booking ID
              </p>

              <p className="text-xl font-bold text-gray-900 mt-1">
                {bookingId}
              </p>

            </div>

            {/* Confirmation */}

            <p className="text-gray-600 mt-5">
              Our team will contact you shortly
              to confirm your booking.
            </p>

            {/* Done */}

            <button
              onClick={() =>
                setShowSuccess(false)
              }
              className="
                w-full
                mt-7
                bg-yellow-400
                hover:bg-yellow-500
                text-black
                font-bold
                py-4
                rounded-xl
                transition
              "
            >
              Done
            </button>

          </div>

        </div>

      )}

    </section>
  );
}