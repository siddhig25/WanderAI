import { useState } from "react";
import aiImg from "../assets/ai.avif";
import discoverImg from "../assets/discover.avif";
import budgetImg from "../assets/budget.avif";

function WhyWanderAI() {
  const [openCard, setOpenCard] = useState(null);

  const features = [
    {
      image: aiImg,
      number: "01",
      title: "AI-Powered Planning",
      description:
        "Create personalized itineraries in seconds based on your interests and travel style.",
      more: "Our AI analyzes your destination, budget, travel duration and preferences to generate customized day-by-day itineraries. Whether you're looking for adventure, luxury, family trips or romantic getaways, WanderAI creates plans tailored specifically for you.",
    },
    {
      image: discoverImg,
      number: "02",
      title: "Smart Recommendations",
      description:
        "Discover hidden gems, trending destinations and experiences tailored just for you.",
      more: "Beyond popular tourist attractions, WanderAI recommends local cafes, hidden beaches, scenic viewpoints, cultural experiences and unique activities based on your interests. Every recommendation is personalized to help you explore like a local.",
    },
    {
      image: budgetImg,
      number: "03",
      title: "Budget Friendly",
      description:
        "Plan incredible journeys while keeping every trip within your budget.",
      more: "From accommodation suggestions and transportation estimates to food and activity recommendations, WanderAI helps optimize your trip without overspending. Travel smarter while maximizing every experience.",
    },
  ];

  return (
    <section className="bg-white mt-20 sm:mt-28 lg:mt-52 pb-16 sm:pb-24 lg:pb-32">
      {/* Heading */}

      <div className="text-center mb-12 sm:mb-16 lg:mb-24 px-4 sm:px-8">
        <div className="mb-6 sm:mb-8">
          <span className="text-3xl md:text-4xl font-extrabold text-blue-500">
            Why
          </span>{" "}
          <span className="text-3xl md:text-4xl font-extrabold text-red-500">
            Wander
          </span>
          <span className="text-3xl md:text-4xl font-extrabold text-yellow-400">
            A
          </span>
          <span className="text-3xl md:text-4xl font-extrabold text-green-500">
            I
          </span>
          <span className="ml-2 text-2xl sm:text-3xl">✨</span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-black leading-tight">
          Travel Smarter.
        </h2>

        <p className="mt-6 lg:mt-8 text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed lg:relative lg:left-90">
          Experience a new way of planning trips with AI-powered
          recommendations, personalized itineraries and seamless travel.
        </p>
      </div>

      {/* Feature Blocks */}

      <div className="px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-10 lg:space-y-12">
        {features.map((feature, index) => (
          <div
            key={index}
            className="
relative
h-[300px]
sm:h-[340px]
md:h-[400px]
lg:h-[500px]
w-full
overflow-hidden
group
"
          >
            {/* Background Image */}

            <img
              src={feature.image}
              alt={feature.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-black/55"></div>

            {/* Content */}

            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-3xl px-5 sm:px-8 md:px-12 lg:px-24">
                <p className="text-white/80 text-sm sm:text-base lg:text-lg mb-2 sm:mb-4">
                  {feature.number}
                </p>

                <h3
                  className="
                  text-white
text-3xl
sm:text-4xl
md:text-5xl
lg:text-7xl
font-semibold
leading-tight
"
                >
                  {feature.title}
                </h3>

                <p
                  className="
text-base
sm:text-lg
lg:text-xl
mt-4
lg:mt-6
leading-relaxed
text-white/90
"
                >
                  {feature.description}
                </p>

                <button
                  onClick={() => setOpenCard(openCard === index ? null : index)}
                  className="
    mt-6
    lg:mt-10
    bg-white
    text-black
    px-5
    sm:px-7
    py-2.5
    sm:py-3
    rounded-full
    font-medium
    text-sm
    sm:text-base
    hover:bg-gray-200
    transition
  "
                >
                  {openCard === index ? "Show Less" : "Read More"}
                </button>
                {openCard === index && (
                  <div
                    className="
      mt-5
      lg:mt-8
      max-w-2xl
      bg-white/15
      backdrop-blur-md
      border
      border-white/20
      rounded-2xl
      lg:rounded-3xl
      p-4
      sm:p-5
      lg:p-6
      animate-fadeIn
    "
                  >
                    <p
                      className="
        text-white
        text-sm
        sm:text-base
        lg:text-lg
        leading-6
        lg:leading-8
      "
                    >
                      {feature.more}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyWanderAI;
