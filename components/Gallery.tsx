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

        {/* Photo Gallery */}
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

        {/* ======================================= */}
        {/* FEATURED TRAVEL VIDEO */}
        {/* ======================================= */}

        <div className="mt-20">

          <div className="text-center mb-10">
            <p className="text-yellow-600 font-bold uppercase tracking-widest">
              Travel Experience
            </p>

            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
              🏔️ Rohtang Pass Snow Experience
            </h2>

            <p className="mt-3 text-gray-600">
              Experience the spectacular snow-covered mountains of
              Himachal Pradesh with SMG Tour & Travels.
            </p>
          </div>

          {/* Video Card */}
          <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl bg-black shadow-2xl">

            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-auto"
            >
              <source
                src="/videos/rohtang.mp4"
                type="video/mp4"
              />

              Your browser does not support the video tag.
            </video>

          </div>

          <p className="mt-5 text-center text-sm text-gray-500">
            Explore Himachal's unforgettable mountain journeys with us.
          </p>

        </div>

      </div>
    </section>
  );
}