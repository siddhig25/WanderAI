import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../components/navbar";
import Footer from "../components/Footer";

function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/trips`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTrips(res.data);
    } catch (err) {
      console.log("Error fetching trips : ", err);
      setError("Unable to load your trips.Please try again");
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (id) => {
    const result = await Swal.fire({
      title: "Delete Trip?",
      text: "This trip will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/trips/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTrips(trips.filter((trip) => trip._id !== id));

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Your trip has been deleted successfully.",
        timer: 1800,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: "Unable to delete trip.",
        confirmButtonColor: "#000",
      });
    }
  };

  const filteredTrips = trips.filter((trip) =>
    trip.destination.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );

  return (
    <>
      <Navbar />

      <div className="h-20 sm:h-24 lg:h-25 bg-blue-200"></div>

      <section
        className="
        min-h-screen
        bg-blue-200
        pb-16
        sm:pb-20
        px-5
        sm:px-8
        lg:px-8
      "
      >
        <div className="max-w-7xl mx-auto">
          {/* Heading */}

          <div className="mb-10 sm:mb-14 lg:mb-16 text-center">
            <h1
              className="
              text-3xl
              sm:text-5xl
              lg:text-6xl

              font-bold
              text-gray-900

              text-center

              lg:relative
              lg:left-30
            "
            >
              My Saved Trips
            </h1>

            <p
              className="
              mt-4
              sm:mt-5

              text-base
              sm:text-lg

              text-gray-500

              max-w-2xl
              mx-auto

              text-center

              lg:relative
              lg:left-108
            "
            >
              Access all your AI-generated travel itineraries in one place.
            </p>
          </div>

          <div className="h-6 sm:h-8 lg:h-10"></div>

          <div
            className="lg:relative
              lg:left-135 max-w-md mx-auto mb-10"
          >
            <input
              type="text"
              placeholder="Search your saved trips...."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="h-4"></div>
          {/* Empty State */}
          <div className="h-4"></div>
          {loading ? (
            <p
              className="lg:relative
              lg:left-170  "
            >
              Loading your trips...
            </p>
          ) : error ? (
            <p className=" lg:relative
              lg:left-28 text-center text-red-500">{error}</p>
          ) : trips.length === 0 ? (
            <div
              className="
              bg-white
              rounded-3xl
              shadow-lg
              border
              border-gray-200

              py-14
              sm:py-20

              px-6

              text-center

              lg:relative
              lg:left-25
            "
            >
              <div className="text-5xl sm:text-6xl mb-6">🧳</div>

              <h2
                className="text-2xl sm:text-3xl font-bold mb-4 
        "
              >
                No Trips Saved!
              </h2>

              <p className="text-gray-500 text-base sm:text-lg">
                Generate your first trip.
              </p>
            </div>
          ) : filteredTrips.length === 0 ? (
            <div
              className="lg:relative
              lg:left-32 text-center py-14"
            >
              <div className="text-5xl mb-6">🔍</div>
              <h2 className="text-2xl font-bold mb-4">
                No Matching Trips Found!
              </h2>
              <p className="text-gray-500">
                Try searching for another destination.
              </p>
            </div>
          ) : (
            <div
              className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-6
              lg:gap-8
            "
            >
              {filteredTrips.map((trip) => (
                <div
                  key={trip._id}
                  className="
                  relative
                  bg-white
                  rounded-[28px]
                  border
                  border-gray-200
                  shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-1
                  transition-all
                  duration-300
                  overflow-hidden
                  lg:relative
        lg:left-25
                "
                >
                  {/* Top */}

                  <div className="px-6 sm:px-8 py-6 sm:py-8">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs uppercase tracking-[5px] text-gray-400 relative left-3">
                          Boarding Pass
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-bold mt-3 break-words">
                          {trip.destination}
                        </h2>

                        <p className="text-gray-500 mt-2 text-sm sm:text-base">
                          Saved on{" "}
                          {new Date(trip.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="text-4xl sm:text-5xl">✈️</div>
                    </div>
                  </div>

                  {/* Ticket Divider */}

                  <div className="relative my-2">
                    <div className="absolute -left-4 sm:-left-5 w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full"></div>

                    <div className="absolute -right-4 sm:-right-5 w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full"></div>

                    <div className="border-t-2 border-dashed border-gray-300"></div>
                  </div>

                  {/* Bottom */}

                  <div className="px-6 sm:px-8 py-6 sm:py-8">
                    <div className="grid grid-cols-3 gap-2 sm:gap-0 text-center">
                      <div>
                        <p className="text-xs uppercase text-gray-400 tracking-widest">
                          Style
                        </p>

                        <p className="font-semibold mt-2 text-sm sm:text-base break-words">
                          {trip.itinerary.tripStats.style}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400 tracking-widest">
                          Days
                        </p>

                        <p className="font-semibold mt-2 text-sm sm:text-base">
                          {trip.itinerary.tripStats.days}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400 tracking-widest">
                          Travelers
                        </p>

                        <p className="font-semibold mt-2 text-sm sm:text-base">
                          {trip.itinerary.tripStats.travelers}
                        </p>
                      </div>
                    </div>

                    <div className="h-4"></div>

                    {/* Buttons */}

                    <div
                      className="
                      mt-8
                      sm:mt-10

                      flex
                      flex-col
                      sm:flex-row

                      gap-4

                      sm:justify-between
                      sm:items-center
                    "
                    >
                      <button
                        onClick={() =>
                          navigate("/aiplanner", {
                            state: {
                              itinerary: trip.itinerary,
                            },
                          })
                        }
                        className="
                        w-full
                        sm:w-auto

                        lg:relative
                        lg:left-2

                        px-6
                        py-3

                        rounded-full

                        bg-black
                        text-white

                        text-sm
                        font-medium

                        hover:bg-gray-800
                        transition
                      "
                      >
                        Open Trip →
                      </button>

                      <button
                        onClick={() => deleteTrip(trip._id)}
                        className="
                        text-red-500
                        font-medium

                        hover:text-red-700
                        transition

                        lg:relative
                        lg:right-10
                      "
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="h-4"></div>

                  {/* Ticket Number */}

                  <div
                    className="
                    hidden
                    lg:block

                    absolute
                    top-8
                    right-24

                    rotate-90

                    text-[10px]
                    tracking-[6px]

                    text-gray-300
                    font-semibold
                  "
                  >
                    WANDERAI
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default MyTrips;
