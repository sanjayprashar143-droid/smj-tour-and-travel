export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900">
            About SMG Tour & Travels
          </h2>

          <p className="text-gray-600 text-lg mt-4">
            Your Trusted Travel Partner in Himachal Pradesh
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Image */}
          <div>
            <img
              src="/images/hero.jpg"
              alt="SMG Tour & Travels"
              className="w-full rounded-3xl shadow-xl"
            />
          </div>

          {/* Right Content */}
          <div>
            <h3 className="text-3xl font-bold text-blue-900 mb-5">
              Explore Himachal With Us
            </h3>

            <p className="text-gray-700 leading-8 mb-5">
              SMG Tour & Travels provides reliable taxi services and customized
              tour packages across Kullu, Manali, Manikaran Sahib, Lahaul Valley
              and Kaza.
            </p>

            <p className="text-gray-700 leading-8 mb-8">
              We provide clean vehicles, experienced drivers, affordable prices,
              and safe journeys to make your trip comfortable and memorable.
            </p>

            <div className="grid grid-cols-2 gap-5">

              <div className="bg-white p-5 rounded-xl shadow text-center">
                <h4 className="text-3xl font-bold text-blue-700">
                  5+
                </h4>
                <p className="text-gray-600">
                  Destinations
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow text-center">
                <h4 className="text-3xl font-bold text-blue-700">
                  24×7
                </h4>
                <p className="text-gray-600">
                  Taxi Service
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow text-center">
                <h4 className="text-3xl font-bold text-blue-700">
                  100%
                </h4>
                <p className="text-gray-600">
                  Customer Satisfaction
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow text-center">
                <h4 className="text-3xl font-bold text-blue-700">
                  Safe
                </h4>
                <p className="text-gray-600">
                  Comfort Journey
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}