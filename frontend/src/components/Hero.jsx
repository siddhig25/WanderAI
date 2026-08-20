import { Link } from "react-router-dom";

import heroImg from "../assets/home8.jpg";

function Hero() {
  return (
    <section
      className="mb-32 relative min-h-screen lg:h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35"></div>

      {/* Hero Content */}
      <div
        className="
      relative
      z-10
      min-h-screen
      flex
      flex-col
      justify-center
      items-center
      text-center
      px-5
      sm:px-8
      lg:px-6
      pt-28
      pb-16
      lg:pt-0
      lg:pb-0
    "
      >
        {/* Small Label */}
        <p className="text-white/80 text-xs sm:text-sm md:text-base tracking-[2px] sm:tracking-[4px] uppercase mb-4 sm:mb-6">
          AI-Powered Travel Planning
        </p>

        {/* Main Heading */}
        <h1 className="text-white text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.1] tracking-tight max-w-5xl">
          Travel.
          <br />
          Reimagined.
        </h1>

        {/* Description */}
        <p className="mt-6 sm:mt-8 text-white/90 text-base sm:text-lg md:text-xl w-full max-w-[320px] sm:max-w-md md:max-w-2xl leading-relaxed">
          Discover breathtaking destinations, build intelligent itineraries, and
          create unforgettable journeys with WanderAI.
        </p>

        {/* Buttons */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-5 w-full sm:w-auto max-w-sm sm:max-w-none">
          <Link to="/Traveldestinations" className="w-full sm:w-auto">
            <button
              className="
            w-full
            sm:w-auto
            bg-white
            text-black
            px-8
            py-4
            rounded-full
            font-medium
            hover:bg-gray-100
            transition
          "
            >
              Explore Destinations
            </button>
          </Link>

          <Link to="/aiplanner" className="w-full sm:w-auto">
            <button
              className="
            w-full
            sm:w-auto
            border
            border-white
            text-white
            px-8
            py-4
            rounded-full
            font-medium
            hover:bg-white
            hover:text-black
            transition
          "
            >
              Plan My Trip
            </button>
          </Link>
        </div>

        {/* Bottom Stats - Mobile */}
        <div className="mt-14 flex lg:hidden justify-center gap-8 text-center text-white flex-wrap">
          <div>
            <h3 className="text-lg font-semibold">50+</h3>
            <p className="text-xs text-gray-300">Destinations</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">10K+</h3>
            <p className="text-xs text-gray-300">Travelers</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">AI</h3>
            <p className="text-xs text-gray-300">Smart Planning</p>
          </div>
        </div>
      </div>

      {/* Bottom Stats - Desktop */}
      <div className="hidden lg:block absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="flex gap-12 text-center text-white">
          <div>
            <h3 className="text-2xl font-semibold">50+</h3>
            <p className="text-sm text-gray-300">Destinations</p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold">10K+</h3>
            <p className="text-sm text-gray-300">Travelers</p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold">AI</h3>
            <p className="text-sm text-gray-300">Smart Planning</p>
          </div>
        </div>
      </div>

      
    </section>
  );
}

export default Hero;
