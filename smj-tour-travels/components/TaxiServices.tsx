const taxis = [
  {
    name: "Swift Dzire",
    image: "/images/dzire.jpg",
    seats: "4 Seater",
  },
  {
    name: "Ertiga",
    image: "/images/Ertiga.jpg",
    seats: "7 Seater",
  },
  {
    name: "Innova Crysta",
    image: "/images/Innova crysta.jpg",
    seats: "7 Seater",
  },
  {
    name: "Mahindra Scorpio",
    image: "/images/scorpio.jpg",
    seats: "7 Seater",
  },
  {
    name: "Tempo Traveller",
    image: "/images/traveller.jpg",
    seats: "12 / 17 Seater",
  },
];

export default function TaxiServices() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-800">
            Our Taxi Services
          </h2>

          <p className="text-gray-600 mt-3 text-lg">
            Comfortable & Reliable Taxi Services Across Himachal Pradesh
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {taxis.map((taxi) => (
            <div
              key={taxi.name}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <img
                src={taxi.image}
                alt={taxi.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800">
                  {taxi.name}
                </h3>

                <p className="text-gray-600 mt-2">
                  Capacity: {taxi.seats}
                </p>

                <a
                  href="https://wa.me/9805635580"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-5 bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-full transition"
                >
                  Book Taxi
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}