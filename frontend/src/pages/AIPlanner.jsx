import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Heroo from "../components/Itinerary/Heroo";
import TripStats from "../components/Itinerary/TripStats";
import Overview from "../components/Itinerary/Overview";
import BudgetAlert from "../components/Itinerary/BudgetAlert";
import DayCard from "../components/Itinerary/Daycard";
import BudgetBreakdown from "../components/Itinerary/BudgetBreakdown";
import InfoSection from "../components/Itinerary/Infosection";
import ActionButtons from "../components/Itinerary/ActionButtons";
import WeatherCard from "../components/Itinerary/WeatherCard";
import AIChat from "../components/Itinerary/AIChat";

import { useReactToPrint } from "react-to-print";

import plannerBg from "../assets/plannerBg.jpg";

function AIPlanner() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");
  const [travelers, setTravelers] = useState("");
  const [itinerary, setItinerary] = useState(null);
  const [showPlaneAnimation, setShowPlaneAnimation] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [weather, setWeather] = useState(null);

  const [showPlanner, setShowPlanner] = useState(false);
  const [loading, setLoading] = useState(false);
  const itineraryRef = useRef(null);

  useEffect(() => {
    if (location.state?.itinerary) {
      setItinerary(location.state.itinerary);
      setDestination(location.state.itinerary.destination);

      setTimeout(() => {
        itineraryRef.current?.scrollIntoView({
          behavior: "smooth",
        });
      }, 300);
    }
  }, [location]);

  const generateItinerary = async () => {
    if (!destination || !days || !budget || !travelers || !style) {
      Swal.fire({
        icon: "warning",
        title: "Incomplete Form",
        text: "Please fill all the fields before generating your trip.",
        confirmButtonColor: "#000",
        confirmButtonText: "OK",
      });
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please login first to generate your itinerary.",
        confirmButtonColor: "#000",
      });

      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/ai/generate`,
        {
          destination,
          days,
          budget,
          travelers,
          style,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setShowPlanner(false);

      // show plane animation
      setShowPlaneAnimation(true);

      // wait for animation
      setTimeout(async () => {
        setItinerary(res.data);

        try {
          const weatherRes = await axios.get(
            `http://localhost:5000/api/weather/${res.data.destination}`,
          );

          setWeather(weatherRes.data);
        } catch (err) {
          console.log("Weather fetch failed");
        }

        setShowPlaneAnimation(false);

        setTimeout(() => {
          itineraryRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 300);
      }, 2500);
    } catch (error) {
      if (error.response?.status === 401) {
        Swal.fire({
          icon: "warning",
          title: "Session Expired",
          text: "Please login again to continue.",
          confirmButtonColor: "#000",
        });

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return;
      }

      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: error.response?.data?.message || "Failed to generate your trip.",
        confirmButtonColor: "#000",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = useReactToPrint({
    contentRef: itineraryRef,
    documentTitle: `${destination}-Itinerary`,
  });

  const fadeIn = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const saveTrip = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
       `${import.meta.env.VITE_API_URL}/api/trips`,
        {
          destination: itinerary.destination,
          itinerary: itinerary,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      Swal.fire({
        icon: "success",
        title: "Trip Saved!",
        text: "Your itinerary has been saved successfully.",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Save Failed",
        text: err.response?.data?.message || "Failed to save your trip.",
        confirmButtonColor: "#000",
      });
    }
  };

  return (
    <>
      <Navbar />

      <section
        className="relative min-h-[100svh] lg:min-h-screen overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${plannerBg})`,
        }}
      >
        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/40"></div>

        {/* Main Layout */}

        <div className="relative z-20 max-w-7xl mx-auto min-h-[100svh] lg:min-h-screen px-5 sm:px-8 lg:px-8">
          <div
            className="
      grid
      lg:grid-cols-2
      min-h-[100svh]
      lg:min-h-screen
      items-center
      gap-10
      md:gap-14
      lg:gap-20
      pt-28
      lg:pt-0
      pb-36
      lg:pb-0
    "
          >
            {/* LEFT */}

            <div className="text-center lg:text-left">
              <div
                className="
          inline-flex
          items-center
          px-4
          sm:px-5
          py-2.5
          sm:py-3
          rounded-full
          border
          border-white/30
          bg-white/10
          backdrop-blur-md
        "
              >
                <span className="font-semibold text-white text-sm sm:text-base">
                  ✨ AI Travel Planner
                </span>
              </div>

              <h1
                className="
          mt-8
          sm:mt-10
          text-5xl
          sm:text-6xl
          md:text-7xl
          lg:text-[9rem]
          font-bold
          tracking-tight
          leading-none
        "
              >
                <span className="text-white">Your Trip.</span>

                <br />

                <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                  Planned.
                </span>
              </h1>
            </div>

            {/* RIGHT */}

            <div
              className="relative

    left-0
    lg:left-47 flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
            >
              <p
                className="
          text-base
          sm:text-lg
          md:text-xl
          lg:text-2xl
          text-white/90
          leading-relaxed
          max-w-xl
          lg:ml-20
        "
              >
                Personalized itineraries, destination recommendations, budget
                planning and unforgettable experiences — all powered by
                WanderAI.
              </p>

              <div className="mt-8 sm:mt-12">
                <button
                  onClick={() => setShowPlanner(true)}
                  className="
            bg-white
            text-black
            px-8
            sm:px-10
            py-4
            sm:py-5
            rounded-full
            font-medium
            hover:scale-105
            transition
            lg:ml-20
          "
                >
                  Start Planning
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Stats */}

        <div className="absolute bottom-8 sm:bottom-10 lg:bottom-16 left-1/2 -translate-x-1/2 z-20 w-full px-4">
          <div
            className="
      mx-auto
      w-fit
      bg-white/15
      backdrop-blur-xl
      border
      border-white/20
      rounded-3xl
      lg:rounded-full
      px-5
      sm:px-8
      lg:px-10
      py-4
      sm:py-5
      lg:py-6
      flex
      gap-6
      sm:gap-10
      lg:gap-12
    "
          ></div>
        </div>
      </section>

      {showPlanner && (
        <div
          className="
      fixed
      inset-0
      z-50
      bg-black/50
      backdrop-blur-md
      flex
      items-center
      justify-center
      overflow-y-auto
      p-4
      sm:p-6
      lg:p-8
    "
        >
          <div
            className="
        relative
        w-full
        max-w-md
        sm:max-w-2xl
        lg:max-w-3xl
        bg-white
        rounded-3xl
        lg:rounded-[40px]
        shadow-2xl
        max-h-[92vh]
        overflow-y-auto
      "
          >
            {/* Desktop / Tablet Close Button */}

            <button
              onClick={() => setShowPlanner(false)}
              className="
          hidden
          sm:flex

          absolute
          top-5
          right-5

          w-11
          h-11

          rounded-full
          bg-white
          shadow-lg

          items-center
          justify-center

          text-xl
          hover:rotate-90
          transition
          z-30
        "
            >
              ✕
            </button>

            {/* Header */}

            <div
              className="
          bg-pink-100
          px-5
          sm:px-8
          lg:px-12
          pt-10
          sm:pt-12
          pb-8
          sm:pb-10
          text-center
         
            lg:left-19
        "
            >
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold">
                Plan Your Trip ✈️
              </h2>

              <p
                className="
            mt-4
            text-gray-600
            text-sm
            sm:text-base
            lg:text-lg
            leading-relaxed
            max-w-xl
            mx-auto
            lg:relative
            lg:left-22
          "
              >
                Tell WanderAI where you want to go and we'll create a
                personalized itinerary for you.
              </p>
            </div>

            {/* Mobile Close Button */}

            <div className="sm:hidden bg-blue-100 px-5 pt-4 flex justify-end">
              <button
                onClick={() => setShowPlanner(false)}
                className="
            w-10
            h-10
            rounded-full
            bg-white
            shadow-lg
            flex
            items-center
            justify-center
            text-xl
            hover:rotate-90
            transition
          "
              >
                ✕
              </button>
            </div>

            {/* Form */}

            <div
              className="
          bg-blue-100
          px-5
          sm:px-8
          lg:px-12
          py-8
          sm:py-10
          lg:py-12
          lg:h-[250px]
          
        "
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {/* Destination */}

                <div>
                  <label className="block mb-3 font-semibold">
                    Destination
                  </label>

                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Tokyo, Paris, Bali..."
                    className="w-full p-4 rounded-2xl bg-white outline-none"
                  />
                </div>

                {/* Days */}

                <div>
                  <label className="block mb-3 font-semibold">
                    Number of Days
                  </label>

                  <input
                    type="number"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    placeholder="5"
                    className="w-full p-4 rounded-2xl bg-white outline-none"
                  />
                </div>

                {/* Budget */}

                <div>
                  <label className="block mb-3 font-semibold">Budget</label>

                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="₹50,000"
                    className="w-full p-4 rounded-2xl bg-white outline-none"
                  />
                </div>

                {/* Travelers */}

                <div>
                  <label className="block mb-3 font-semibold">Travelers</label>

                  <input
                    type="number"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    placeholder="2"
                    className="w-full p-4 rounded-2xl bg-white outline-none"
                  />
                </div>
              </div>

              <div className="h-5"></div>

              {/* Travel Style */}

              <div className="mt-8">
                <label className="block mb-3 font-semibold">Travel Style</label>

                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="
              w-full
              p-4
              rounded-2xl
              bg-white
              outline-none
            "
                >
                  <option value="">Select Style</option>
                  <option>Luxury</option>
                  <option>Adventure</option>
                  <option>Romantic</option>
                  <option>Family</option>
                  <option>Budget</option>
                </select>
              </div>
              <div className="h-5"></div>

              {/* Generate Button */}
              <div className="mt-14 sm:mt-16 flex justify-center">
                <button
                  onClick={generateItinerary}
                  disabled={loading}
                  className="
      w-full
      sm:w-auto
      sm:min-w-[240px]
      px-10
      py-4
      rounded-2xl
      bg-black
      text-white
      font-semibold
      hover:scale-105
      transition
    "
                >
                  {loading
                    ? "Planning Your Dream Trip..."
                    : "Generate My Trip ✨"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showPlaneAnimation && (
        <div
          className="
      fixed
      inset-0
      bg-white
      z-[999]
      flex
      flex-col
      items-center
      justify-center
      overflow-hidden
      px-4
    "
        >
          <motion.div
            initial={{ x: "-120vw" }}
            animate={{ x: "120vw" }}
            transition={{
              duration: 3.2,
              ease: "easeInOut",
            }}
            className="text-6xl sm:text-7xl lg:text-8xl"
          >
            ✈️
          </motion.div>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="
        mt-8
        sm:mt-10
        lg:mt-12
        text-lg
        sm:text-xl
        lg:text-2xl
        font-semibold
        text-center
      "
          >
            Preparing your journey...
          </motion.h2>
        </div>
      )}
      {/* AI Generated Itinerary */}

      {itinerary && (
        <section
          ref={itineraryRef}
          className="
      relative
      min-h-screen
      py-12
      sm:py-16
      lg:py-20
      px-4
      sm:px-6
      lg:px-8
      overflow-hidden
    "
        >
          {/* Passport Background */}

          <div
            className="
        absolute
        inset-0
        opacity-60
        bg-no-repeat
        bg-cover
        bg-center
        pointer-events-none
      "
            style={{
              backgroundImage: "url('/images/background.avif')",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* ================= HERO ================= */}

            <Heroo itinerary={itinerary} fadeIn={fadeIn} />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= TRIP STATS ================= */}

            <TripStats
              itinerary={itinerary}
              fadeIn={fadeIn}
              staggerContainer={staggerContainer}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= OVERVIEW ================= */}

            <Overview itinerary={itinerary} fadeIn={fadeIn} />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= WEATHER ================= */}

            <WeatherCard weather={weather} fadeIn={fadeIn} />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= BUDGET ALERT ================= */}

            <BudgetAlert itinerary={itinerary} fadeIn={fadeIn} />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= BUDGET ================= */}

            <BudgetBreakdown
              budget={itinerary.budget}
              budgetMessage={itinerary.budgetMessage}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= DAY WISE PLAN ================= */}

            <div className="space-y-8 sm:space-y-10 lg:space-y-12">
              {itinerary?.days?.map((day) => (
                <DayCard key={day.day} day={day} fadeIn={fadeIn} />
              ))}
            </div>

            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= HOTELS ================= */}

            <InfoSection
              title="Recommended Hotels"
              data={itinerary.hotels}
              type="hotels"
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= RESTAURANTS ================= */}

            <InfoSection
              title="Best Restaurants"
              data={itinerary.restaurants}
              type="restaurants"
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= LOCAL FOODS ================= */}

            <InfoSection
              title="Local Foods"
              data={itinerary.foods}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= HIDDEN GEMS ================= */}

            <InfoSection
              title="Hidden Gems"
              data={itinerary.hiddenGems}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= TRANSPORT ================= */}

            <InfoSection
              title="Transportation"
              data={itinerary.transportation}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= SHOPPING ================= */}

            <InfoSection
              title="Shopping"
              data={itinerary.shopping}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= PACKING ================= */}

            <InfoSection
              title="Packing Checklist"
              data={itinerary.packing}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= SAFETY ================= */}

            <InfoSection
              title="Safety Tips"
              data={itinerary.safety}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= AI CHAT ================= */}

            <AIChat
              itinerary={itinerary}
              setItinerary={setItinerary}
              itineraryRef={itineraryRef}
              fadeIn={fadeIn}
            />
            <div className="h-5 sm:h-6 lg:h-7"></div>

            {/* ================= BUTTONS ================= */}

            <ActionButtons
              handlePrint={handlePrint}
              setItinerary={setItinerary}
              saveTrip={saveTrip}
              fadeIn={fadeIn}
            />

            <div className="h-5 sm:h-6 lg:h-7"></div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}

export default AIPlanner;
