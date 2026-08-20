import { motion } from "framer-motion";

function Overview({ itinerary, fadeIn }) {
  return (
    <motion.section
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="
        mb-16
        sm:mb-20
        lg:mb-24
        px-5
        sm:px-8
        lg:px-0
        lg:ml-40
        lg:relative
        lg:left-40
      "
    >
      <h2
        className="
          text-2xl
          sm:text-3xl
          font-semibold
          pb-4
          mb-6
          sm:mb-8
          text-gray-600
        "
      >
        Trip Overview
      </h2>

      <p
        className="
          text-base
          sm:text-lg
          leading-7
          sm:leading-9
          text-gray-700
          text-justify
          max-w-5xl
        "
      >
        {itinerary?.overview}
      </p>
    </motion.section>
  );
}

export default Overview;