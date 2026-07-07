export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10 mt-0">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-yellow-400">
            SMJ Tour & Travels
          </h2>
          <p className="mt-4 text-gray-300">
            Reliable Taxi Service & Himachal Tour Packages.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>Destinations</li>
            <li>Taxi Services</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>

          <p>📞 +91 98056 35580</p>
          <p>📧 smjtourtravels@gmail.com</p>
          <p>📍 Kullu, Himachal Pradesh</p>
        </div>

      </div>

      <div className="border-t border-blue-700 mt-8 pt-5 text-center text-gray-300">
        © 2026 SMJ Tour & Travels. All Rights Reserved.
      </div>
    </footer>
  );
}