import { useState } from "react";
import axios from "axios";

function AIChat({ itinerary, setItinerary, itineraryRef }) {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatedItinerary, setUpdatedItinerary] = useState(null);
  const [applied, setApplied] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;

    try {
      setLoading(true);
      setReply("");
      setUpdatedItinerary(null);
      setApplied(false);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/chat`,
        {
          itinerary,
          question,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setReply(res.data.reply || "I couldn't generate a response.");

      if (res.data.updatedItinerary) {
        setUpdatedItinerary(res.data.updatedItinerary);
      } else {
        setUpdatedItinerary(null);
      }
    } catch (err) {
      console.error("AI Chat Error:", err);

      setReply(
        err.response?.data?.message ||
          "Failed to contact WanderAI. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const applyChanges = () => {
    if (!updatedItinerary) return;

    setItinerary(updatedItinerary);
    setUpdatedItinerary(null);
    setApplied(true);

    setTimeout(() => {
      itineraryRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);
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
              Ask travel questions or modify your itinerary.
            </p>
          </div>
        </div>

        {/* Input */}

        <textarea
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about your trip... Example: What food should I try?"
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

        {/* Ask Button */}

        <button
          onClick={askAI}
          disabled={loading || !question.trim()}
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
            disabled:opacity-50
            disabled:cursor-not-allowed
            disabled:hover:scale-100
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

            {/* Apply Changes */}

            <div className="mt-8 flex justify-center sm:justify-end">
              <button
                onClick={applyChanges}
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

        {/* Applied Message */}

        {applied && (
          <div className="mt-6 p-4 rounded-2xl bg-green-50 border border-green-200 text-green-700 text-center font-medium">
            ✅ Changes applied successfully!
          </div>
        )}
      </div>
    </section>
  );
}

export default AIChat;