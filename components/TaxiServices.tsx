import Image from "next/image";

const taxis = [
  {
    name: "Swift Dzire",
    image: "/images/dzire.jpg",
    seats: "4 Seater",
    ac: "Air Conditioned",
    luggage: "2 Bags",
    trip: "Local & Outstation",
  },
  {
    name: "Ertiga",
    image: "/images/Ertiga.jpg",
    seats: "6+1 Seater",
    ac: "Air Conditioned",
    luggage: "3 Bags",
    trip: "Family Tours",
  },
  {
    name: "Innova Crysta",
    image: "/images/Innova crysta.jpg",
    seats: "7+1 Seater",
    ac: "Premium AC",
    luggage: "4 Bags",
    trip: "Luxury Tours",
  },
  {
    name: "Mahindra Scorpio",
    image: "/images/scorpio.jpg",
    seats: "6+1 Seater",
    ac: "Air Conditioned",
    luggage: "3 Bags",
    trip: "Mountain Tours",
  },
  {
    name: "Tempo Traveller",
    image: "/images/traveller.jpg",
    seats: "12 / 17 Seater",
    ac: "Pushback AC",
    luggage: "Large Luggage Space",
    trip: "Group Tours",
  },
];

export default function TaxiServices() {
  return (
    <section
      id="taxi-services"
      className="py-20 bg-gradient-to-b from-gray-100 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Taxi Fleet
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Comfortable, Safe & Reliable Taxi Services Across Himachal Pradesh
          </p>
        </div>

        {/* TAXI CARDS */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {taxis.map((taxi) => (
            <div
              key={taxi.name}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* VEHICLE IMAGE */}
              <Image
                src={taxi.image}
                alt={taxi.name}
                width={600}
                height={400}
                className="h-64 w-full object-cover transition duration-500 hover:scale-105"
              />

              <div className="p-6">

                {/* VEHICLE NAME */}
                <h3 className="text-2xl font-bold text-gray-900">
                  {taxi.name}
                </h3>

                {/* VEHICLE DETAILS */}
                <div className="mt-4 space-y-2 text-gray-600">

                  <p>
                    👥 <strong>Capacity:</strong>{" "}
                    {taxi.seats}
                  </p>

                  <p>
                    ❄️ <strong>AC:</strong>{" "}
                    {taxi.ac}
                  </p>

                  <p>
                    🧳 <strong>Luggage:</strong>{" "}
                    {taxi.luggage}
                  </p>

                  <p>
                    📍 <strong>Service:</strong>{" "}
                    {taxi.trip}
                  </p>

                </div>

                {/* DATABASE BOOKING BUTTON */}
                <a
                  href="#booking"
                  className="mt-6 block w-full rounded-xl bg-yellow-400 py-3 text-center font-semibold text-black transition duration-300 hover:bg-yellow-500"
                >
                  🚖 Book Now
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}