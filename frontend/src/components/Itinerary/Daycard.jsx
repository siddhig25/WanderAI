import { motion } from "framer-motion";

function DayCard({ day, fadeIn }) {
  return (
    <motion.section
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="
        w-full
        max-w-5xl
        mx-auto
        px-4
        sm:px-6
        lg:px-0
        py-6
        lg:py-10
        space-y-6
        lg:space-y-10
        lg:relative
        lg:left-40
      "
    >
      {/* Day Heading */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4 sm:pb-5 gap-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-600">
          Day {day.day}
        </h2>

        <span className="text-sm sm:text-base text-gray-500">
          WanderAI Plan
        </span>
      </div>

      {/* Morning */}

      <div>
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-5">
          Morning
        </h3>

        <ul className="space-y-3">
          {day.morning.map((item, index) => (
            <li
              key={index}
              className="
                rounded-lg
                p-3
                sm:p-4
                text-sm
                sm:text-base
                leading-relaxed
              "
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Afternoon */}

      <div>
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-5">
          Afternoon
        </h3>

        <ul className="space-y-3">
          {day.afternoon.map((item, index) => (
            <li
              key={index}
              className="
                rounded-lg
                p-3
                sm:p-4
                text-sm
                sm:text-base
                leading-relaxed
              "
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Evening */}

      <div>
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-5">
          Evening
        </h3>

        <ul className="space-y-3">
          {day.evening.map((item, index) => (
            <li
              key={index}
              className="
                rounded-lg
                p-3
                sm:p-4
                text-sm
                sm:text-base
                leading-relaxed
              "
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

export default DayCard;
