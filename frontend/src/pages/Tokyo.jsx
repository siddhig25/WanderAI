import { Link } from "react-router-dom";
import Footer from "../components/Footer";

import tokyo from "../assets/tokyo.avif";
import suica from "../assets/suica.png";

import tokyo1 from "../assets/tokyo1.jpg";
import tokyo2 from "../assets/tokyo2.jpg";
import tokyo3 from "../assets/tokyo3.jpg";
import tokyo4 from "../assets/tokyo4.jpg";
import tokyo5 from "../assets/tokyo5.jpg";

function Tokyo() {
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
            Tokyo At A Glance
          </h2>

          <div className="h-8 lg:h-15"></div>

          <img
            src={tokyo}
            alt="Tokyo"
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
              md:grid-cols-2
              lg:grid-cols-4
              gap-6
              lg:relative
              lg:left-23
            "
          >
            <div className="bg-pink-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">👥</div>
              <h3 className="font-bold text-lg lg:text-xl">Population</h3>
              <p className="text-gray-600 mt-2">37 Million+</p>
            </div>

            <div className="bg-blue-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">💴</div>
              <h3 className="font-bold text-lg lg:text-xl">Currency</h3>
              <p className="text-gray-600 mt-2">Japanese Yen</p>
            </div>

            <div className="bg-purple-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">🗣️</div>
              <h3 className="font-bold text-lg lg:text-xl">Language</h3>
              <p className="text-gray-600 mt-2">Japanese</p>
            </div>

            <div className="bg-yellow-100 p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] text-center">
              <div className="text-4xl lg:text-5xl mb-4">✈️</div>
              <h3 className="font-bold text-lg lg:text-xl">Best Time</h3>
              <p className="text-gray-600 mt-2">March - May</p>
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
            Why Everyone Loves Tokyo ❤️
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
            Tokyo is one of the few cities in the world where ancient temples
            stand beside futuristic skyscrapers. You can spend your morning
            exploring peaceful shrines, enjoy world-famous sushi for lunch, and
            finish your day surrounded by neon lights in Shibuya. Every
            neighborhood feels like a completely different world, making Tokyo
            one of the most exciting destinations for travelers.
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
            Top Experiences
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
                🌃
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Cross Shibuya Crossing
                </h3>

                <p className="mt-4 text-gray-600 text-base lg:text-lg">
                  Experience the busiest pedestrian crossing on Earth.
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
                ⛩️
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Visit Sensoji Temple
                </h3>

                <p className="mt-4 text-gray-600 text-base lg:text-lg">
                  Tokyo's oldest temple and one of Japan's most famous
                  landmarks.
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
                🎮
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Explore Akihabara
                </h3>

                <p className="mt-4 text-gray-600 text-base lg:text-lg">
                  The ultimate paradise for anime and gaming lovers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 lg:h-15"></div>

      <section className="py-14 lg:py-24 bg-blue-50 lg:h-[200px] sm:h-[250px]">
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
            Fun Facts About Tokyo 🎉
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
              <h3 className="text-xl lg:text-2xl font-bold">🚆 Trains</h3>

              <p className="mt-4 text-gray-600">
                Tokyo's railway system carries millions of passengers daily.
              </p>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-[24px] lg:rounded-[30px]">
              <h3 className="text-xl lg:text-2xl font-bold">
                🍣 Sushi Capital
              </h3>

              <p className="mt-4 text-gray-600">
                Some of the world's best sushi restaurants are here.
              </p>
            </div>

            <div className="bg-white p-6 lg:p-8 rounded-[24px] lg:rounded-[30px] sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl lg:text-2xl font-bold">🌸 Sakura</h3>

              <p className="mt-4 text-gray-600">
                Cherry blossom season transforms the city into a pink paradise.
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
            <img
              src={suica}
              alt="Suica Card"
              className="w-full rounded-[24px] lg:rounded-[30px] shadow-xl"
            />

            <div className="text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-bold">
                Get a Suica Card 🚆
              </h3>

              <p className="mt-6 text-base lg:text-lg text-gray-600 leading-7 lg:leading-8">
                The Suica card makes traveling around Tokyo incredibly easy. You
                can use it on trains, buses, vending machines, convenience
                stores and much more.
              </p>

              <ul className="mt-8 space-y-4 text-base lg:text-lg">
                <li>✅ Easy transport access</li>
                <li>✅ Cashless payments</li>
                <li>✅ Saves time</li>
                <li>✅ Perfect for tourists</li>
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
              📸 Tokyo Through The Lens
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
              Explore Tokyo's most iconic sights, vibrant neighborhoods and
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
                src={tokyo1}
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
                src={tokyo2}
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
                src={tokyo3}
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
                src={tokyo4}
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
                src={tokyo5}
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
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 lg:h-[290px] sm:h-[100px]">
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
              Ready To Plan Your Tokyo Trip?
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
              Let WanderAI create a personalized Tokyo itinerary based on your
              budget, interests, travel style and dream experiences.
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

export default Tokyo;
