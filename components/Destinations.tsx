"use client";

import { useState } from "react";

const destinations = [
  {
    name: "Kullu",
    image: "/images/kullu.jpg",
    description:
      "Experience the beautiful valley, rivers, temples, and adventure activities of Kullu.",
  },
  {
    name: "Manali",
    image: "/images/manali.jpg",
    description:
      "Snow-covered mountains, Solang Valley, Rohtang Pass, and unforgettable adventures.",
  },
  {
    name: "Manikaran Sahib",
    image: "/images/Manikaran.jpg",
    description:
      "Visit the famous Gurudwara Sahib and experience the natural hot water springs.",
  },
  {
    name: "Lahaul Valley",
    image: "/images/lahaul.jpg",
    description:
      "Explore breathtaking mountain roads, glaciers and monasteries.",
  },
  {
    name: "Kaza (Spiti)",
    image: "/images/kaza.jpg",
    description:
      "Discover the beauty of Spiti Valley with ancient monasteries and stunning landscapes.",
  },
];

export default function Destinations() {
  const [selectedDestination, setSelectedDestination] =
    useState<(typeof destinations)[number] | null>(null);

  return (
    <section
      id="destinations"
      className="py-20 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-800">
            Popular Destinations
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Explore Kullu Valley & Beyond with SMG Tour & Travels
          </p>
        </div>

        {/* DESTINATION CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {destinations.map((place) => (
            <div
              key={place.name}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition duration-300"
            >

              {/* IMAGE */}
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-64 object-cover"
              />

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-2xl font-bold text-gray-800">
                  {place.name}
                </h3>

                <p className="mt-3 text-gray-600">
                  {place.description}
                </p>

                {/* EXPLORE BUTTON */}
                <button
                  onClick={() =>
                    setSelectedDestination(place)
                  }
                  className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition duration-300"
                >
                  Explore →
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* ========================================= */}
      {/* DESTINATION POPUP */}
      {/* ========================================= */}

      {selectedDestination && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-5"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedDestination(null)}
              className="absolute top-4 right-4 z-10 bg-black/70 hover:bg-red-600 text-white w-10 h-10 rounded-full text-xl transition"
            >
              ×
            </button>

            {/* DESTINATION IMAGE */}
            <img
              src={selectedDestination.image}
              alt={selectedDestination.name}
              className="w-full h-72 md:h-96 object-cover"
            />

            {/* DESTINATION DETAILS */}
            <div className="p-8">

              <p className="text-blue-600 font-semibold uppercase tracking-wide">
                Explore Himachal Pradesh
              </p>

              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
                {selectedDestination.name}
              </h2>

              <p className="mt-4 text-gray-600 text-lg leading-8">
                {selectedDestination.description}
              </p>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-4 mt-7">

                <a
                  href="#booking"
                  onClick={() =>
                    setSelectedDestination(null)
                  }
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-7 py-3 rounded-full font-bold transition"
                >
                  🚖 Book Taxi
                </a>

                <button
                  onClick={() =>
                    setSelectedDestination(null)
                  }
                  className="border border-gray-300 hover:bg-gray-100 px-7 py-3 rounded-full font-semibold transition"
                >
                  Close
                </button>

              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}