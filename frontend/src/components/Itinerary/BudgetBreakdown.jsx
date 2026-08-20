import { motion } from "framer-motion";

function BudgetBreakdown({ budget, budgetMessage, fadeIn }) {
  if (!budget) return null;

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
        lg:left-24
      "
    >
      <div
        className="
          border
          rounded-xl
          p-5
          sm:p-7
          lg:p-10
        "
      >
        <h2
          className="
            text-2xl
            sm:text-3xl
            font-bold
            mb-6
            sm:mb-8
            text-gray-600
          "
        >
          Budget Breakdown
        </h2>

        {budgetMessage && (
          <div className="mb-6 sm:mb-8 p-4 sm:p-5 border rounded-lg bg-gray-100">
            <p className="font-semibold text-sm sm:text-base">
              {budgetMessage}
            </p>
          </div>
        )}

        {/* Responsive Table */}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse">
            <tbody>
              <tr className="border-b">
                <td className="py-3 sm:py-4 font-medium">Hotel</td>
                <td className="py-3 sm:py-4 text-right">
                  {budget.hotel}
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3 sm:py-4 font-medium">Food</td>
                <td className="py-3 sm:py-4 text-right">
                  {budget.food}
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3 sm:py-4 font-medium">
                  Transportation
                </td>
                <td className="py-3 sm:py-4 text-right">
                  {budget.transport}
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3 sm:py-4 font-medium">
                  Activities
                </td>
                <td className="py-3 sm:py-4 text-right">
                  {budget.activities}
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3 sm:py-4 font-medium">
                  Shopping
                </td>
                <td className="py-3 sm:py-4 text-right">
                  {budget.shopping}
                </td>
              </tr>

              <tr className="text-lg sm:text-xl font-bold">
                <td className="pt-5 sm:pt-6">
                  Total
                </td>

                <td className="pt-5 sm:pt-6 text-right">
                  {budget.total}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.section>
  );
}

export default BudgetBreakdown;