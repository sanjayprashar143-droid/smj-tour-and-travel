import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import TaxiServices from "@/components/TaxiServices";
import TaxiBooking from "@/components/TaxiBooking";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CallButton from "@/components/CallButton";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <Destinations />
      <TaxiServices />
      <TaxiBooking />
      <About />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <CallButton />

    </main>
  );
}