import Image from "next/image";

export default function Gallery() {
  const images = [
    {
      src: "/images/kullu.jpg",
      title: "Kullu Valley",
    },
    {
      src: "/images/manali.jpg",
      title: "Manali",
    },
    {
      src: "/images/Manikaran.jpg",
      title: "Manikaran Sahib",
    },
    {
      src: "/images/lahaul.jpg",
      title: "Lahaul Valley",
    },
    {
      src: "/images/kaza.jpg",
      title: "Kaza (Spiti)",
    },
    {
      src: "/images/sissu-1.jpg",
      title: "Sissu",
    },
    {
      src: "/images/atal-tunnel.jpg",
      title: "Atal Tunnel",
    },
  ];

  return (
    <section
      id="gallery"
      className="py-20 bg-gradient-to-b from-white to-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Explore Our Destinations
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Discover the breathtaking beauty of Himachal Pradesh with
            SMG Tour & Travels. Visit famous destinations and create
            unforgettable memories.
          </p>

        </div>

        {/* Gallery */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {images.map((item, index) => (

            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-xl"
            >

              <Image
                src={item.src}
                alt={item.title}
                width={600}
                height={400}
                className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-black/40 opacity-0 transition duration-500 group-hover:opacity-100"></div>

              {/* Text */}

              <div className="absolute bottom-0 left-0 w-full p-6 text-white">

                <h3 className="text-2xl font-bold drop-shadow-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm opacity-0 transition duration-500 group-hover:opacity-100">
                  Experience the beauty of {item.title} with SMG Tour &
                  Travels.
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}