import { motion } from "framer-motion";

function BudgetAlert({ itinerary, fadeIn }) {
  if (!itinerary?.budgetAlert) return null;

  return (
    <motion.div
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
        lg:left-24
      "
    >
      <div
        className="
          border
          border-red-300
          bg-red-50
          rounded-xl
          p-5
          sm:p-6
          lg:p-8
        "
      >
        <h2
          className="
            text-xl
            sm:text-2xl
            font-semibold
            mb-3
            sm:mb-4
          "
        >
          🚨 Budget Alert
        </h2>

        <p
          className="
            text-gray-700
            text-base
            sm:text-lg
            leading-7
            sm:leading-8
          "
        >
          {itinerary.budgetAlert}
        </p>
      </div>
    </motion.div>
  );
}

export default BudgetAlert;