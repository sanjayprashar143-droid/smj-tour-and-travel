export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero-premium.jpg')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 items-center min-h-screen gap-16">

          {/* LEFT CONTENT */}
          <div>

            <span className="inline-flex items-center gap-2 bg-yellow-400 text-black font-semibold px-5 py-2 rounded-full shadow-lg">
              ⭐ Rated 4.9 by Happy Travelers
            </span>

            <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              Explore
              <span className="text-yellow-400"> Kullu Valley </span>
              <br />
              & Beyond
            </h1>

            <p className="mt-8 text-lg lg:text-xl text-gray-200 leading-9 max-w-xl">
              Premium Taxi Service, Airport Transfers, Local Sightseeing
              and Customized Himachal Tour Packages covering
              Kullu, Manali, Kasol, Manikaran, Sissu,
              Atal Tunnel, Lahaul & Spiti Valley.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="https://wa.me/919805635580"
                target="_blank"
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

            {/* Stats */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">
                            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">
                <h3 className="text-3xl font-bold text-yellow-400">5000+</h3>
                <p className="text-white mt-2">Trips</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">
                <h3 className="text-3xl font-bold text-yellow-400">2000+</h3>
                <p className="text-white mt-2">Happy Clients</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">
                <h3 className="text-3xl font-bold text-yellow-400">24×7</h3>
                <p className="text-white mt-2">Support</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 text-center border border-white/20">
                <h3 className="text-3xl font-bold text-yellow-400">4.9★</h3>
                <p className="text-white mt-2">Google Rating</p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE BOOKING CARD */}

          <div className="hidden lg:block">

            <div className="bg-white/15 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl">

              <h2 className="text-3xl font-bold text-white mb-6">
                Book Your Taxi
              </h2>

              <input
                type="text"
                placeholder="Pickup Location"
                className="w-full p-4 rounded-xl mb-4 bg-white/80 outline-none"
              />

              <input
                type="text"
                placeholder="Drop Location"
                className="w-full p-4 rounded-xl mb-4 bg-white/80 outline-none"
              />

              <input
                type="date"
                className="w-full p-4 rounded-xl mb-4 bg-white/80 outline-none"
              />

              <select
                className="w-full p-4 rounded-xl mb-6 bg-white/80 outline-none"
              >
                <option>Select Vehicle</option>
                <option>Swift Dzire</option>
                <option>Ertiga</option>
                <option>Innova Crysta</option>
                <option>Scorpio</option>
                <option>Tempo Traveller</option>
              </select>

              <a
                href="https://wa.me/919805635580"
                target="_blank"
                className="block text-center bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-4 rounded-xl transition"
              >
                Book on WhatsApp
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}