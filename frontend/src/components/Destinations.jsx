/*import tokyo from "../assets/tokyo.avif";
import paris from "../assets/paris.avif";
import bali from "../assets/bali.avif";
import switzerland from "../assets/switzerland.avif";
import dubai from "../assets/dubai.avif";
import maldives from "../assets/maldives.avif";
import iceland from "../assets/iceland.avif";
import santorini from "../assets/santorini.avif";

function Destinations() {
  const destinations = [
    {
      image: tokyo,
      country: "Japan",
      city: "Tokyo",
      desc: "A vibrant blend of futuristic innovation and timeless traditions.",
    },
    {
      image: paris,
      country: "France",
      city: "Paris",
      desc: "Elegant streets, iconic landmarks, and unforgettable romance.",
    },
    {
      image: bali,
      country: "Indonesia",
      city: "Bali",
      desc: "Tropical beaches, lush landscapes, and spiritual retreats.",
    },
    {
      image: switzerland,
      country: "Switzerland",
      city: "Swiss Alps",
      desc: "Snow-capped mountains and breathtaking alpine adventures.",
    },
    {
      image: dubai,
      country: "UAE",
      city: "Dubai",
      desc: "Luxury, architecture, and extraordinary desert experiences.",
    },
    {
      image: maldives,
      country: "Maldives",
      city: "Maldives",
      desc: "Crystal-clear waters and world-class island escapes.",
    },
    {
      image: iceland,
      country: "Iceland",
      city: "Reykjavik",
      desc: "Northern lights, glaciers, and dramatic natural wonders.",
    },
    {
      image: santorini,
      country: "Greece",
      city: "Santorini",
      desc: "Whitewashed villages overlooking the Aegean Sea.",
    },
  ];

  return (
    <section className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading *}

        <div className="text-center max-w-4xl mx-auto mb-24">
          <p className="text-gray-500 text-lg mb-4">Featured Destinations</p>

          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-black leading-none">
            Explore The World.
          </h2>

          <p className="text-gray-600 text-xl mt-8 leading-relaxed">
            Discover handpicked destinations curated by WanderAI for
            unforgettable journeys and extraordinary experiences.
          </p>
        </div>

        {/* Cards *}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition duration-300"
            >
              {/* Image *}

              <div className="overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.city}
                  className="w-full h-[280px] object-cover group-hover:scale-105 transition duration-700"
                />
              </div>

              {/* Content *}

              <div className="p-8">
                <p className="text-gray-500 text-xs tracking-[3px] uppercase mb-3">
                  {destination.country}
                </p>

                <h3 className="text-3xl font-semibold text-black mb-4">
                  {destination.city}
                </h3>

                <p className="text-gray-600 leading-8 text-lg mb-6">
                  {destination.desc}
                </p>

                <button className="text-black font-medium border-b border-black pb-1 hover:opacity-60 transition">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Destinations;*/

import { Link } from "react-router-dom";


import dubai from "../assets/dubai.avif";
import maldives from "../assets/maldives.avif";
import iceland from "../assets/iceland.avif";
import santorini from "../assets/santorini.avif";

function Destinations() {
  
  const destinations = [
    {
      image: dubai,
      name: "Dubai",
      country: "UAE",
      link: "/dubai",
      description: "Luxury, innovation, and world-class experiences await.",
    },
    {
      image: maldives,
      name: "Maldives",
      country: "Indian Ocean",
      link: "/maldives",
      description: "Crystal-clear waters and exclusive island escapes.",
    },
    {
      image: iceland,
      name: "Iceland",
      country: "Nordic Region",
      link: "/iceland",
      description:
        "Volcanoes, glaciers, waterfalls and magical northern lights.",
    },
    {
      image: santorini,
      name: "Santorini",
      country: "Greece",
      link: "/santorini",
      description: "Whitewashed beauty overlooking the sparkling Aegean Sea.",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-32">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-20">
        {/* Heading */}
        
        <div className="max-w-7xl mx-auto mb-12 sm:mb-16 lg:mb-24 text-center">
          <p
            className="relative

    left-0
    lg:left-30 text-gray-500 text-sm sm:text-base lg:text-lg mb-3 lg:mb-4 font-medium"
          >
            Featured Destinations
          </p>

          <h2
            className="relative

    left-0
    lg:left-26 text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-semibold tracking-tight text-black leading-tight lg:leading-none"
          >
            Explore The World.
          </h2>

          <p
            className="
    relative

    left-0
    lg:left-119

    mt-5
    text-xl
    text-gray-600
    leading-relaxed
    max-w-3xl

    text-center
    lg:text-left

    px-4
    lg:px-0
  "
          >
            Discover handpicked destinations curated by WanderAI
          </p>
        </div>

        {/* Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-10">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="group bg-white rounded-[28px] lg:rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}

              <div className="overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 sm:h-72 lg:h-[380px] object-cover group-hover:scale-105 transition duration-700"
                />
              </div>

              {/* Content */}

              <div className="p-5 sm:p-6 lg:p-8">
                <p className="text-[11px] sm:text-xs uppercase tracking-[2px] sm:tracking-[3px] text-gray-500 mb-2">
                  {destination.country}
                </p>

                <h3 className="text-2xl sm:text-3xl font-semibold text-black mb-3">
                  {destination.name}
                </h3>

                <p className="text-gray-600 text-base sm:text-lg leading-7 sm:leading-8 mb-6">
                  {destination.description}
                </p>

                <Link to={destination.link}>
                  <button className="relative left-3 font-medium text-black border-b border-black pb-1 hover:opacity-60 transition">
                    Explore →
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Destinations;
