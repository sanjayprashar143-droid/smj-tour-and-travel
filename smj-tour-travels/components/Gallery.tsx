import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/images/kullu.jpg", title: "Kullu" },
    { src: "/images/manali.jpg", title: "Manali" },
    { src: "/images/Manikaran.jpg", title: "Manikaran Sahib" },
    { src: "/images/lahaul.jpg", title: "Lahaul Valley" },
    { src: "/images/kaza.jpg", title: "Kaza" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Explore Our Destinations
        </h2>

        <p className="text-center text-gray-600 mb-10">
          Beautiful places you can visit with SMJ Tour & Travels.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <Image
                src={item.src}
                alt={item.title}
                width={500}
                height={350}
                className="w-full h-64 object-cover hover:scale-105 transition duration-500"
              />

              <div className="p-4">
                <h3 className="text-xl font-semibold text-center">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}