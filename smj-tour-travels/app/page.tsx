import Navbar from "@/components/Navbar";
import Destinations from "@/components/Destinations";
import TaxiServices from "@/components/TaxiServices";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Explore Kullu Valley & Beyond
          </h1>

          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
            Discover the beauty of Kullu, Manali, Manikaran Sahib,
            Lahaul Valley and Kaza with SMJ Tour & Travels.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/919805635580"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition"
            >
              Book Now
            </a>

            <a
              href="#destinations"
              className="border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
            >
              Explore Destinations
            </a>
          </div>
        </div>
      </section>

      {/* Sections */}
      <Destinations />
      <TaxiServices />
      <About />
      <Reviews />
      <Contact />

      {/* Footer */}
      <Footer />
      <WhatsAppButton />
    </main>
  );
}