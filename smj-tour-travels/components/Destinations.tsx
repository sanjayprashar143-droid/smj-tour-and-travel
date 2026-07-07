const destinations = [
  {
    name: "Kullu",
    image: "/images/kullu.jpg",
    description: "Experience the beautiful valley, rivers, temples, and adventure activities of Kullu.",
  },
  {
    name: "Manali",
    image: "/images/manali.jpg",
    description: "Snow-covered mountains, Solang Valley, Rohtang Pass, and unforgettable adventures.",
  },
  {
    name: "Manikaran Sahib",
    image: "/images/Manikaran.jpg",
    description: "Visit the famous Gurudwara Sahib and experience the natural hot water springs.",
  },
  {
    name: "Lahaul Valley",
    image: "/images/lahaul.jpg",
    description: "Explore breathtaking mountain roads, glaciers and monasteries.",
  },
  {
    name: "Kaza (Spiti)",
    image: "/images/kaza.jpg",
    description: "Discover the beauty of Spiti Valley with ancient monasteries and stunning landscapes.",
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-800">
            Popular Destinations
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Explore Kullu Valley & Beyond with SMJ Tour & Travels
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((place) => (
            <div
              key={place.name}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition duration-300"
            >
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800">
                  {place.name}
                </h3>

                <p className="mt-3 text-gray-600">
                  {place.description}
                </p>

                <button className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}