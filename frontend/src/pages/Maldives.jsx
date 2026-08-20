import { Link } from "react-router-dom";
import Footer from "../components/Footer";

import maldives from "../assets/maldives.avif";

import maldives1 from "../assets/maldives1.jpg";
import maldives2 from "../assets/maldives2.jpg";
import maldives3 from "../assets/maldives3.jpg";
import maldives4 from "../assets/maldives4.avif";
import maldives5 from "../assets/maldives5.jpg";
function Maldives() {
  return (
    <>
      <div className="h-10 lg:h-15"></div>

      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              text-center
              mb-10
              lg:mb-14
              lg:relative
              lg:left-23
            "
          >
            🏝️ Maldives At A Glance
          </h2>

          <div className="h-8 lg:h-15"></div>

          <img
            src={maldives}
            alt="Maldives"
            className="
              w-full
              h-[220px]
              sm:h-[320px]
              lg:w-[2500px]
              lg:h-[400px]
              object-cover
              rounded-[24px]
              lg:rounded-[40px]
              shadow-2xl
              lg:relative
              lg:left-23
            "
          />

          <div className="h-8 lg:h-15"></div>

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-6
              lg:relative
              lg:left-23
            "
          >
            <div className="bg-pink-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">👥</div>
              <h3 className="font-bold text-lg lg:text-xl">Population</h3>
              <p className="text-gray-600 mt-2">5.3 Million+</p>
            </div>

            <div className="bg-blue-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">💴</div>
              <h3 className="font-bold text-lg lg:text-xl">Currency</h3>
              <p className="text-gray-600 mt-2">Maldivian Rufiyaa (MVR)</p>
            </div>

            <div className="bg-purple-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">🗣️</div>
              <h3 className="font-bold text-lg lg:text-xl">Language</h3>
              <p className="text-gray-600 mt-2">
                Dhivehi (English widely spoken in resorts)
              </p>
            </div>

            <div className="bg-yellow-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">✈️</div>
              <h3 className="font-bold text-lg lg:text-xl">Best Time</h3>
              <p className="text-gray-600 mt-2">November – April</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>

      <section className="py-14 lg:py-24 bg-pink-50">
        <div
          className="
            max-w-5xl
            mx-auto
            px-5
            sm:px-6
            lg:px-8
            text-center
            lg:relative
              lg:left-55
          "
        >
          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              mb-8
              lg:mb-10
            "
          >
            Why Most People Are Choosing Maldives Recently ❤️
          </h2>

          <p
            className="
              text-base
              sm:text-lg
              lg:text-xl
              leading-8
              lg:leading-10
              text-gray-700
            "
          >
            The Maldives is a tropical paradise made up of over a thousand coral
            islands surrounded by crystal-clear turquoise waters. Known for its
            luxurious overwater villas, pristine white-sand beaches and vibrant
            marine life, it is one of the most beautiful and relaxing
            destinations in the world. Whether you're planning a honeymoon,
            family vacation or peaceful escape, the Maldives offers
            unforgettable moments at every turn.
          </p>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2
            className="
        text-3xl
        sm:text-4xl
        lg:text-5xl
        font-bold
        text-center
        mb-12
        lg:mb-20
        lg:relative
        lg:left-40
      "
          >
            🌟 Top Experiences
          </h2>

          <div className="space-y-10 lg:space-y-16">
            <div
              className="
          flex
          flex-col
          md:flex-row
          items-center
          md:items-start
          text-center
          md:text-left
          gap-6
          lg:gap-10
          lg:relative
          lg:left-10
        "
            >
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-pink-100 flex items-center justify-center text-4xl lg:text-5xl">
                🏠
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Stay In An Overwater Villa
                </h3>

                <p className="mt-4 text-gray-600 text-base lg:text-lg">
                  Wake up to panoramic ocean views and step directly into the
                  lagoon from your private villa.
                </p>
              </div>
            </div>

            <div
              className="
          flex
          flex-col
          md:flex-row
          items-center
          md:items-start
          text-center
          md:text-left
          gap-6
          lg:gap-10
          lg:relative
          lg:left-10
        "
            >
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-blue-100 flex items-center justify-center text-4xl lg:text-5xl">
                🤿
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Snorkel With Marine Life
                </h3>

                <p className="mt-4 text-gray-600 text-base lg:text-lg">
                  Explore colorful coral reefs, tropical fish, sea turtles and
                  even manta rays.
                </p>
              </div>
            </div>

            <div
              className="
          flex
          flex-col
          md:flex-row
          items-center
          md:items-start
          text-center
          md:text-left
          gap-6
          lg:gap-10
          lg:relative
          lg:left-10
        "
            >
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-purple-100 flex items-center justify-center text-4xl lg:text-5xl">
                🌅
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Sunset Cruise
                </h3>

                <p className="mt-4 text-gray-600 text-base lg:text-lg">
                  Sail across the Indian Ocean while enjoying breathtaking
                  sunset views and dolphin sightings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>

      <section className="py-14 lg:py-24 bg-blue-50 lg:h-[250px] sm:h-[250px]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2
            className="
        text-3xl
        sm:text-4xl
        lg:text-5xl
        font-bold
        text-center
        mb-10
        lg:mb-16
        lg:relative
        lg:left-47
      "
          >
            Fun Facts About Maldives 🎉
          </h2>

          <div className="h-6 lg:h-10"></div>

          <div
            className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6
        lg:gap-8
        lg:relative
        lg:left-40
      "
          >
            <div className="bg-white p-6 lg:p-8 rounded-[24px] lg:rounded-[30px]">
              <h3 className="text-xl lg:text-2xl font-bold">
                🌊 Lowest Country In The World
              </h3>

              <p className="mt-4 text-gray-600">
                The Maldives has an average elevation of only about 1.5 meters
                above sea level.
              </p>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-[24px] lg:rounded-[30px]">
              <h3 className="text-xl lg:text-2xl font-bold">
                🏝️ 1,000+ Islands
              </h3>

              <p className="mt-4 text-gray-600">
                The country consists of approximately 1,190 coral islands
                grouped into 26 atolls.
              </p>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl lg:text-2xl font-bold">
                🐠 Incredible Marine Biodiversity
              </h3>

              <p className="mt-4 text-gray-600">
                The Maldives is home to thousands of marine species including
                whale sharks and manta rays.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>

      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2
            className="
        text-3xl
        sm:text-4xl
        lg:text-5xl
        font-bold
        text-center
        mb-10
        lg:mb-16
        lg:relative
        lg:left-45
      "
          >
            Travel Tips 🧳
          </h2>

          <div className="h-6 lg:h-10"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-bold">
                🚤 Plan Your Resort Transfers
              </h3>

              <p className="mt-6 text-base lg:text-lg text-gray-600 leading-7 lg:leading-8">
                Most resorts are located on private islands and require
                speedboat or seaplane transfers from the airport.
              </p>

              <ul className="mt-8 space-y-4 text-base lg:text-lg">
                <li>✅ Hassle-free arrival</li>
                <li>✅ Saves travel time</li>
                <li>✅ Better budget planning</li>
                <li>✅ Smooth resort experience</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>

      <section className="py-16 lg:py-28 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <p
              className="
          text-pink-500
          font-semibold
          text-sm
          sm:text-base
          lg:relative
          lg:left-25
        "
            >
              📸 Maldives Views
            </p>

            <h2
              className="
          mt-4
          text-3xl
          sm:text-4xl
          lg:text-6xl
          font-bold
          lg:relative
          lg:left-25
        "
            >
              Places You'll Never Forget
            </h2>

            <div className="h-5 lg:h-7"></div>

            <p
              className="
          text-gray-600
          mt-4
          text-base
          sm:text-lg
          lg:text-xl
          max-w-3xl
          mx-auto
          lg:relative
          lg:left-88
        "
            >
              Explore Maldives's most iconic sights, vibrant neighborhoods and
              unforgettable experiences.
            </p>
          </div>

          <div className="h-3 lg:h-5"></div>

          <div
            className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-12
        gap-5
        lg:relative
        lg:left-23
      "
          >
            <div className="sm:col-span-2 lg:col-span-6">
              <img
                src={maldives1}
                alt=""
                className="
            w-full
            h-[280px]
            sm:h-[400px]
            lg:h-[500px]
            object-cover
            rounded-[24px]
            lg:rounded-[40px]
            shadow-xl
          "
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-6">
              <img
                src={maldives2}
                alt=""
                className="
            w-full
            h-[220px]
            lg:h-[240px]
            object-cover
            rounded-[24px]
            lg:rounded-[40px]
            shadow-xl
          "
              />

              <img
                src={maldives3}
                alt=""
                className="
            w-full
            h-[220px]
            lg:h-[240px]
            object-cover
            rounded-[24px]
            lg:rounded-[40px]
            shadow-xl
            mt-5
          "
              />
            </div>

            <div className="sm:col-span-1 lg:col-span-4">
              <img
                src={maldives4}
                alt=""
                className="
            w-full
            h-[250px]
            lg:h-[300px]
            object-cover
            rounded-[24px]
            lg:rounded-[40px]
            shadow-xl
          "
              />
            </div>

            <div className="sm:col-span-1 lg:col-span-8">
              <img
                src={maldives5}
                alt=""
                className="
            w-full
            h-[250px]
            lg:h-[300px]
            object-cover
            rounded-[24px]
            lg:rounded-[40px]
            shadow-xl
          "
              />
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>

      <section className="py-16 lg:py-32 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 lg:h-[350px]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 lg:h-[290px]">
          <div
            className="
        rounded-[30px]
        lg:rounded-[50px]
        p-8
        sm:p-10
        lg:p-16
        text-center
        lg:relative
        lg:left-48
      "
          >
            <div className="text-5xl lg:text-7xl mb-6">✈️🤖</div>

            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black">
              Ready To Escape To Paradise?
            </h2>

            <div className="h-4 lg:h-5"></div>

            <p
              className="
          text-base
          sm:text-lg
          lg:text-xl
          text-gray-600
          mt-6
          lg:mt-8
          max-w-3xl
          mx-auto
          lg:relative
          lg:left-48
        "
            >
              Let WanderAI create a personalized Maldives itinerary based on
              your budget, travel style, dream resort and favorite island
              experiences.
            </p>

            <div className="h-4 lg:h-5"></div>

            <div className="mt-8 lg:mt-12 flex justify-center gap-5 flex-wrap">
              <Link to="/AIPlanner">
                <button
                  className="
              px-8
              lg:px-10
              py-4
              lg:py-5
              rounded-full
              bg-black
              text-white
              text-base
              lg:text-lg
              font-semibold
              hover:scale-105
              transition
              lg:relative
              lg:left-3
            "
                >
                  Yes, Plan My Trip ✨
                </button>
                <div className="h-10 sm:h-15"></div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Maldives;
