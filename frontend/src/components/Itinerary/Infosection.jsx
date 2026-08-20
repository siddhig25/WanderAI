import { motion } from "framer-motion";

function InfoSection({ title, data, fadeIn, type = "list" }) {
  if (!data || data.length === 0) return null;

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
        lg:relative
        lg:left-40
      "
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-gray-600 border-b pb-3">
        {title}
      </h2>

      {/* Simple List */}

      {type === "list" && (
        <ul className="space-y-3 sm:space-y-4">
          {data.map((item, index) => (
            <li
              key={index}
              className="rounded-lg p-3 sm:p-4 text-sm sm:text-base leading-relaxed"
            >
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* Hotels */}

      {type === "hotels" && (
        <div className="space-y-4 sm:space-y-6">
          {data.map((hotel, index) => (
            <div key={index} className="border rounded-lg p-4 sm:p-5">
              <h3 className="text-lg sm:text-xl font-semibold">{hotel.name}</h3>

              <p className="mt-2 text-sm sm:text-base">
                <strong>Price:</strong> {hotel.price}
              </p>

              <p className="mt-2 text-sm sm:text-base leading-relaxed">
                {hotel.reason}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Restaurants */}

      {type === "restaurants" && (
        <div className="space-y-4 sm:space-y-6 border-b pb-6">
          {data.map((restaurant, index) => (
            <div key={index} className="rounded-lg p-4 sm:p-5">
              <h3 className="text-lg sm:text-xl font-semibold">
                {restaurant.name}
              </h3>

              <p className="mt-2 text-sm sm:text-base">
                <strong>Must Try:</strong> {restaurant.dish}
              </p>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
}

export default InfoSection;
