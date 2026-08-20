import { useState } from "react";
import axios from "axios";

function AIChat({ itinerary, setItinerary }) {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatedItinerary, setUpdatedItinerary] = useState(null);
  const [applied, setApplied] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/chat",
        {
          itinerary,
          question,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReply(res.data.reply);
      setUpdatedItinerary(res.data.updatedItinerary);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to contact AI.");
    }

    setLoading(false);
  };

  return (
    <section className="mt-12 sm:mt-16 lg:mt-20">
      <div
        className="
          max-w-6xl
          mx-auto
          lg:ml-40
          px-5
          sm:px-8
          lg:px-10
          py-6
          sm:py-8
          lg:py-10
          rounded-3xl
          border
          border-gray-200
          bg-white/90
          backdrop-blur-lg
          shadow-xl
          lg:relative
        lg:left-40
        "
      >
        {/* Heading */}

        <div className="flex items-center gap-4 mb-6 sm:mb-8">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black flex items-center justify-center text-xl sm:text-2xl">
            🤖
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ask WanderAI
            </h2>

            <p className="text-sm sm:text-base text-gray-500 mt-1">
              Modify your itinerary or ask travel questions.
            </p>
          </div>
        </div>

        {/* Input */}

        <textarea
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Replace your days here....Example: Can you replace Day 2 with a beach day?"
          className="
            w-full
            border
            border-gray-300
            rounded-2xl
            p-4
            sm:p-5
            resize-none
            focus:outline-none
            focus:ring-2
            focus:ring-black
          "
        />

        <button
          onClick={askAI}
          disabled={loading}
          className="
            mt-6
            w-full
            sm:w-auto
            px-8
            py-3
            rounded-xl
            bg-black
            text-white
            font-semibold
            hover:scale-105
            transition
          "
        >
          {loading ? "Thinking..." : "Ask AI ✨"}
        </button>

        {/* AI Response */}

        {reply && (
          <div
            className="
              mt-8
              sm:mt-10
              rounded-2xl
              bg-gray-50
              border
              border-gray-200
              p-5
              sm:p-8
            "
          >
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-5">
              AI Response
            </h3>

            <p className="leading-7 sm:leading-8 whitespace-pre-wrap">
              {reply}
            </p>
          </div>
        )}

        {/* Updated Itinerary */}

        {updatedItinerary && (
          <div
            className="
              mt-8
              sm:mt-10
              rounded-3xl
              border
              border-blue-200
              bg-gradient-to-br
              from-blue-50
              via-white
              to-purple-50
              shadow-lg
              p-5
              sm:p-8
            "
          >
            <div className="flex items-start sm:items-center gap-4">
              <div
                className="
                  w-12
                  h-12
                  sm:w-14
                  sm:h-14
                  rounded-full
                  bg-gradient-to-r
                  from-blue-600
                  via-purple-600
                  to-pink-600
                  text-white
                  flex
                  items-center
                  justify-center
                  text-xl
                  sm:text-2xl
                "
              >
                ✨
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Itinerary Updated
                </h3>

                <p className="text-sm sm:text-base text-gray-600 mt-1">
                  WanderAI has prepared an updated version of your itinerary.
                  Review the changes and apply them if you're happy.
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-center sm:justify-end">
              <button
                onClick={() => {
                  setItinerary(updatedItinerary);
                  setUpdatedItinerary(null);
                  setApplied(true);

                  setTimeout(() => {
                    itineraryRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }, 200);
                }}
                className="
                  w-full
                  sm:w-auto
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-blue-600
                  via-purple-600
                  to-pink-600
                  text-white
                  font-semibold
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >
                Apply Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AIChat;
