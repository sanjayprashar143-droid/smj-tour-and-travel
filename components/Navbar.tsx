"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl shadow-xl"
          : "bg-black/20 backdrop-blur-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2"
        >
          <h1 className="text-3xl font-extrabold">
            <span className="text-yellow-400">
              SMG
            </span>

            <span className="text-white">
              {" "}Tour & Travels
            </span>
          </h1>
        </a>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 text-white font-medium">

          {/* Home */}
          <li>
            <a
              href="/"
              className="hover:text-yellow-400 transition duration-300"
            >
              Home
            </a>
          </li>

          {/* Destinations */}
          <li>
            <a
              href="#destinations"
              className="hover:text-yellow-400 transition duration-300"
            >
              Destinations
            </a>
          </li>

          {/* Taxi */}
          <li>
            <a
              href="#taxi-services"
              className="hover:text-yellow-400 transition duration-300"
            >
              Taxi
            </a>
          </li>

          {/* About */}
          <li>
            <a
              href="#about"
              className="hover:text-yellow-400 transition duration-300"
            >
              About
            </a>
          </li>

          {/* Contact */}
          <li>
            <a
              href="#contact"
              className="hover:text-yellow-400 transition duration-300"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Book Button */}
        <a
          href="#booking"
          className="hidden md:block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-full transition duration-300 hover:scale-105"
        >
          Book Now
        </a>

      </div>
    </nav>
  );
}