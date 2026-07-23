export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-3">

        {/* Company Info */}
        <div>
          <h2 className="text-3xl font-bold text-yellow-400">
            SMG Tour & Travels
          </h2>

          <p className="mt-4 text-gray-300 leading-7">
            SMG Tour & Travels provides reliable taxi services,
            airport transfers, local sightseeing, and customized
            Himachal tour packages across Kullu, Manali,
            Manikaran, Kasol, Sissu, Atal Tunnel,
            Lahaul, and Spiti Valley.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-semibold mb-5 text-yellow-400">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-yellow-400 cursor-pointer transition">
              🏠 Home
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              📍 Destinations
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              🚖 Taxi Services
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              ℹ️ About Us
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              📞 Contact
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-2xl font-semibold mb-5 text-yellow-400">
            Contact Us
          </h3>

          <div className="space-y-3 text-gray-300">
            <p>📞 +91 98056 35580</p>

            <p>📧 smgtourtravels@gmail.com</p>

            <p>📍 Kullu, Himachal Pradesh</p>

            <p>🕒 Available 24×7</p>
          </div>
        </div>

      </div>

      <div className="border-t border-blue-700 mt-10 pt-6 text-center text-gray-300 text-sm">
        © 2026 SMG Tour & Travels | Designed with ❤️ in Himachal Pradesh |
        All Rights Reserved.
      </div>
    </footer>
  );
}