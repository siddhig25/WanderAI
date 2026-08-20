import { motion } from "framer-motion";

function ActionButtons({ handlePrint, setItinerary, saveTrip, fadeIn }) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="
        mt-12
        sm:mt-16
        lg:mt-20
        mb-10
        sm:mb-12
        px-5
        sm:px-8
        lg:px-0
        lg:ml-40
        flex
        flex-col
        sm:flex-row
        justify-center
        gap-4
        sm:gap-6
        lg:relative
        lg:left-25
      "
    >
      <button
        onClick={handlePrint}
        className="
          w-full
          sm:w-auto
          border
          border-black
          px-6
          py-3
          rounded-lg
          hover:bg-black
          hover:text-white
          transition
        "
      >
        Download PDF
      </button>

      <button
        onClick={() => setItinerary(null)}
        className="
          w-full
          sm:w-auto
          border
          border-black
          px-6
          py-3
          rounded-lg
          hover:bg-black
          hover:text-white
          transition
        "
      >
        Close Itinerary
      </button>

      <button
        onClick={saveTrip}
        className="
          w-full
          sm:w-auto
          border
          border-black
          px-6
          py-3
          rounded-lg
          hover:bg-black
          hover:text-white
          transition
        "
      >
        Save Trip
      </button>
    </motion.div>
  );
}

export default ActionButtons;
