import { motion } from "framer-motion";

function TripStats({ itinerary, fadeIn, staggerContainer }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-4
        sm:gap-6
        mb-16
        sm:mb-20
        lg:mb-24
        px-5
        sm:px-8
        lg:px-0
        lg:ml-40
        lg:relative
        lg:left-24
      "
    >
      {/* Days */}

      <motion.div
        variants={fadeIn}
        className="
          border
          rounded-xl
          p-5
          sm:p-6
          lg:p-8
          text-center
        "
      >
        <h2
          className="
            text-lg
            sm:text-xl
            font-bold
            text-gray-500
            break-words
          "
        >
          📅 {itinerary?.tripStats?.days} Days
        </h2>
      </motion.div>

      {/* Travelers */}

      <motion.div
        variants={fadeIn}
        className="
          border
          rounded-xl
          p-5
          sm:p-6
          lg:p-8
          text-center
        "
      >
        <h2
          className="
            text-lg
            sm:text-xl
            font-bold
            text-gray-500
            break-words
          "
        >
          👥 {itinerary?.tripStats?.travelers} Travelers
        </h2>
      </motion.div>

      {/* Travel Style */}

      <motion.div
        variants={fadeIn}
        className="
          border
          rounded-xl
          p-5
          sm:p-6
          lg:p-8
          text-center
        "
      >
        <h2
          className="
            text-lg
            sm:text-xl
            font-bold
            text-gray-500
            break-words
          "
        >
          🧳 {itinerary?.tripStats?.style} Travel Style
        </h2>
      </motion.div>

      {/* Destination */}

      <motion.div
        variants={fadeIn}
        className="
          border
          rounded-xl
          p-5
          sm:p-6
          lg:p-8
          text-center
        "
      >
        <h2
          className="
            text-lg
            sm:text-xl
            font-bold
            text-gray-500
            break-words
          "
        >
          📍 {itinerary?.destination} Destination
        </h2>
      </motion.div>
    </motion.div>
  );
}

export default TripStats;
