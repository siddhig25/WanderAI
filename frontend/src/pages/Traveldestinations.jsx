import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../components/navbar";
import Footer from "../components/Footer";

import heroImg from "../assets/dhomee.jpg";

import tokyo from "../assets/tokyo.avif";
import paris from "../assets/paris.avif";
import bali from "../assets/bali.avif";

import dubai from "../assets/dubai.avif";
import maldives from "../assets/maldives.avif";
import iceland from "../assets/iceland.avif";
import santorini from "../assets/santorini.avif";

const destinations = [
  {
    image: tokyo,
    name: "Tokyo",
    country: "Japan",
    link: "/tokyo",
    description:
      "A vibrant blend of futuristic innovation, neon-lit streets and timeless Japanese traditions.",
  },

  {
    image: paris,
    name: "Paris",
    country: "France",
    link: "/paris",
    description:
      "Elegant streets, iconic landmarks, world-class cuisine and unforgettable romance.",
  },
  {
    image: bali,
    name: "Bali",
    country: "Indonesia",
    link: "/bali",
    description:
      "Tropical beaches, lush rice terraces, spiritual temples and breathtaking sunsets.",
  },

  {
    image: dubai,
    name: "Dubai",
    country: "UAE",
    link: "/dubai",
    description:
      "Luxury skyscrapers, desert safaris, futuristic experiences and vibrant nightlife.",
  },
  {
    image: maldives,
    name: "Maldives",
    country: "Indian Ocean",
    link: "/maldives",
    description:
      "Crystal-clear waters, overwater villas and paradise-like island escapes.",
  },
  {
    image: iceland,
    name: "Iceland",
    country: "Nordic Region",
    link: "/iceland",
    description:
      "Northern Lights, volcanoes, glaciers and dramatic landscapes unlike anywhere else.",
  },
  {
    image: santorini,
    name: "Santorini",
    country: "Greece",
    link: "/santorini",
    description:
      "Whitewashed villages, blue-domed churches and magical sunset views over the Aegean Sea.",
  },
];

function Traveldestinations() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();



  const destinationRoutes = {
  tokyo: "/tokyo",
  japan: "/tokyo",

  paris: "/paris",
  france: "/paris",

  bali: "/bali",
  indonesia: "/bali",

  dubai: "/dubai",
  uae: "/dubai",

  maldives: "/maldives",

  iceland: "/iceland",

  santorini: "/santorini",
  greece: "/santorini",
};
  const handleSearch = () => {
    const value = search.toLowerCase().trim();

    if (!value) {
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: "Please enter a destination!",
        confirmButtonText: "Okay",
      });
      return;
    }

    const route = destinationRoutes[value];

    if (route) {
  navigate(route);
    } else {
      Swal.fire({
        icon: "error",
        title: "Destination Not Found",
        text: "We couldn't find this destination. Please try another one!",
        confirmButtonText: "Try Again",
      });
    }
  };
  return (
    <>
      <Navbar />

      {/* HERO */}

      <section
        className="
    relative
    min-h-screen
    bg-cover
    bg-center
    overflow-hidden
  "
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      >
        {/* Soft Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>

        {/* Content */}
        <div
          className="
    relative
    z-10

    min-h-screen

    max-w-7xl
    mx-auto

    px-6
    sm:px-8
    lg:px-10

    flex
    flex-col

    justify-center

    pt-24
    lg:pt-0

    pb-16
  "
        >
          <p
            className="
        text-white/80
        text-base
        sm:text-lg
        font-medium
        tracking-wide
        mb-4
        lg:mb-6
      "
          >
            ✈️ WanderAI Destinations
          </p>

          <h1
            className="
        text-white
        font-semibold
        tracking-tight
        leading-[0.9]

        text-5xl
        sm:text-6xl
        md:text-8xl
        lg:text-[9rem]

        h-auto
        lg:h-[300px]

        max-w-5xl
      "
          >
            Explore
            <br />
            Beyond.
          </h1>

          <p
            className="
        text-white/90

        text-lg
        sm:text-xl
        md:text-2xl

        mt-6
        lg:mt-8

        max-w-xl
        lg:max-w-2xl

        leading-relaxed
      "
          >
            Discover extraordinary cities, hidden gems and unforgettable
            adventures powered by intelligent travel planning.
          </p>

          <div className="flex gap-5 mt-10 lg:mt-12"></div>
        </div>

        {/* Bottom Stats */}

        <div
          className="
      absolute

      bottom-8
      left-1/2
      -translate-x-1/2

      lg:left-10
      lg:translate-x-0

      flex
      gap-8
      sm:gap-12

      text-center
      lg:text-left
    "
        >
          <div>
            <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold">
              50+
            </h3>
            <p className="text-white/70 text-sm sm:text-base">Countries</p>
          </div>

          <div>
            <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold">
              1K+
            </h3>
            <p className="text-white/70 text-sm sm:text-base">Experiences</p>
          </div>

          <div>
            <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold">
              10K+
            </h3>
            <p className="text-white/70 text-sm sm:text-base">Travelers</p>
          </div>
        </div>
      </section>

      <div className="h-16 lg:h-22"></div>

      {/* SEARCH DESTINATIONS */}

      <section
        className="
    relative
    py-20
    lg:py-32
    overflow-hidden
    bg-gradient-to-br
    from-blue-50
    via-purple-50
    to-pink-50
    lg:h-[300px]
    sm:h-[250px]
  "
      >
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
          {/* Badge */}

          <div className="inline-block mb-6 lg:mb-8">
            <span
              className="
          text-base
          sm:text-lg
          font-semibold

          lg:relative
          lg:left-40
        "
            >
              🌍 AI Destination Finder
            </span>
          </div>

          {/* Heading */}

          <h2
            className="
        text-4xl
        sm:text-5xl
        md:text-6xl
        lg:text-7xl
        font-bold
        tracking-tight

        lg:relative
        lg:left-40
      "
          >
            Where Do You
            <span className="block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Want To Go?
            </span>
          </h2>

          {/* Description */}

          <p
            className="
        mt-6
        lg:mt-8

        text-base
        sm:text-lg
        lg:text-xl

        text-gray-600
        leading-relaxed

        max-w-3xl
        mx-auto

        lg:relative
        lg:left-80
      "
          >
            Type any city, country, island or dream destination and let WanderAI
            inspire your next unforgettable adventure.
          </p>

          {/* Search Box */}

          <div className="mt-10 lg:mt-14 max-w-4xl mx-auto">
            <div
              className="
          bg-white
          rounded-3xl
          md:rounded-full

          shadow-2xl

          p-3

          flex
          flex-col
          md:flex-row

          gap-4

          items-stretch
          md:items-center

          lg:relative
          lg:left-80
        "
            >
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="🔍 Search Tokyo, Bali, Switzerland..."
                className="
            flex-1
            px-6
            py-4
            outline-none
            text-base
            sm:text-lg
            rounded-full
          "
              />

              <button
                onClick={handleSearch}
                className="
            w-full
            md:w-auto

            bg-gradient-to-r
            from-blue-500
            via-purple-500
            to-pink-500

            text-white

            px-8
            py-4

            rounded-full

            font-semibold

            hover:scale-105
            transition
          "
              >
                Explore ✨
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="h-16 lg:h-22"></div>

      {/* DESTINATION GRID */}

      <section className="lg:bg-blue-100 py-20 lg:py-40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Heading */}

          <div className="text-center mb-16 lg:mb-32">
            <p className="text-purple-600 font-semibold text-base sm:text-lg mb-5 lg:relative lg:left-25">
              ✨ Popular Places
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight lg:relative lg:left-25">
              Discover The World
            </h2>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl mt-6 max-w-3xl mx-auto lg:relative lg:left-87">
              Explore handpicked destinations curated by WanderAI.
            </p>
          </div>

          <div className="h-6 lg:h-15"></div>

          {/* Destinations */}

          <div
            className="
    lg:relative
    lg:left-23
  "
          >
            {destinations.map((destination, index) => (
              <div
                key={index}
                className="
        group
        bg-white
        
        lg:rounded-[40px]
        p-5
        lg:p-6

        shadow-lg
        hover:shadow-2xl
        transition-all
        duration-500

        mb-10 sm:mb-12 lg:mb-12
      "
              >
                <div
                  className="
          grid
          grid-cols-1
          lg:grid-cols-[380px_1fr]
          gap-8
          items-center

          lg:relative
          lg:left-30
        "
                >
                  {/* Image */}

                  <div className="overflow-hidden rounded-[24px] lg:rounded-[30px]">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="
              w-full
              h-[220px]
              sm:h-[260px]
              object-cover
              group-hover:scale-110
              transition
              duration-700
            "
                    />
                  </div>

                  {/* Content */}

                  <div className="text-center lg:text-left">
                    <span
                      className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-gray-100
              text-gray-600
              text-sm
              font-medium
            "
                    >
                      {destination.country}
                    </span>

                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-5">
                      {destination.name}
                    </h3>

                    <p
                      className="
              text-gray-600
              text-base
              sm:text-lg
              leading-7
              sm:leading-8
              mt-5
              max-w-2xl
              mx-auto
              lg:mx-0
            "
                    >
                      {destination.description}
                    </p>

                    <Link to={destination.link}>
                      <button
                        className="
                mt-6
                lg:mt-8
                px-8
                py-4
                rounded-full
                bg-black
                text-white
                font-medium
                hover:translate-x-2
                transition
              "
                      >
                        Explore →
                      </button>
                      <div className="h-5"></div>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-12 lg:h-22"></div>

      {/* CATEGORIES */}

      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="text-center text-4xl sm:text-5xl lg:text-7xl font-semibold mb-12 lg:mb-20 lg:relative lg:left-35">
            Travel Your Way
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-blue-100 p-8 lg:p-12 rounded-[32px] lg:relative lg:left-20">
              <h3 className="text-2xl lg:text-3xl font-semibold">
                🏝 Beach Escapes
              </h3>
            </div>

            <div className="bg-green-100 p-8 lg:p-12 rounded-[32px] lg:relative lg:left-20">
              <h3 className="text-2xl lg:text-3xl font-semibold">
                🏔 Adventures
              </h3>
            </div>

            <div className="bg-purple-100 p-8 lg:p-12 rounded-[32px] lg:relative lg:left-20">
              <h3 className="text-2xl lg:text-3xl font-semibold">
                ✨ Luxury Travel
              </h3>
            </div>

            <div className="bg-yellow-100 p-8 lg:p-12 rounded-[32px] lg:relative lg:left-20">
              <h3 className="text-2xl lg:text-3xl font-semibold">
                🍜 Food Journeys
              </h3>
            </div>

            <div className="bg-pink-100 p-8 lg:p-12 rounded-[32px] lg:relative lg:left-20">
              <h3 className="text-2xl lg:text-3xl font-semibold">
                🌿 Nature Retreats
              </h3>
            </div>

            <div className="bg-orange-100 p-8 lg:p-12 rounded-[32px] lg:relative lg:left-20">
              <h3 className="text-2xl lg:text-3xl font-semibold">
                🌆 City Breaks
              </h3>
            </div>
          </div>
        </div>
      </section>

      <div className="h-12 lg:h-18"></div>

      {/* FEATURED SPOTLIGHT */}

      <section className="py-20 lg:py-32 bg-[#fafafa]">
        <div
          className="
      max-w-7xl
      mx-auto
      px-5
      sm:px-8
      grid
      grid-cols-1
      lg:grid-cols-2
      gap-10
      lg:gap-16
      items-center
    "
        >
          <img
            src={maldives}
            alt="Maldives"
            className="
        rounded-[28px]
        lg:rounded-[40px]
        h-[260px]
        sm:h-[350px]
        lg:h-[400px]
        w-full
        object-cover
      "
          />

          <div className="text-center lg:text-left">
            <p className="text-blue-600 font-medium mb-4">
              Destination Spotlight
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
              Maldives
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mt-6 lg:mt-8 leading-relaxed">
              Escape into crystal-clear waters, overwater villas, breathtaking
              sunsets and unforgettable luxury experiences.
            </p>

            <Link to="/Maldives">
              <button
                className="
            mt-8
            lg:mt-10
            w-full
            sm:w-auto
            bg-black
            text-white
            px-8
            py-4
            rounded-full
          "
              >
                Explore Maldives
              </button>
            </Link>
          </div>
        </div>
      </section>

      <div className="h-12 lg:h-22"></div>

      <Footer />
    </>
  );
}

export default Traveldestinations;
