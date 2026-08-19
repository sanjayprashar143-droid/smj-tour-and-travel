export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-blue-900">
            Contact Us
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Get in touch with SMG Tour & Travels.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h3 className="text-2xl font-bold mb-6">
              Contact Information
            </h3>

            <p className="mb-4">
              📞 +91 98056 35580
            </p>

            <p className="mb-4">
              📧 smgtourtravels@gmail.com
            </p>

            <p className="mb-4">
              📍 Kullu, Himachal Pradesh
            </p>

            <a
              href="https://wa.me/919805635580"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition"
            >
              Chat on WhatsApp
            </a>

          </div>

          {/* Send Message */}
          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h3 className="text-2xl font-bold mb-6">
              Send Message
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded mb-4"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded mb-4"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full border p-3 rounded mb-4"
            />

            <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg transition">
              Send
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}