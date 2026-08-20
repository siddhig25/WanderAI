function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div
      className="
        mb-10
        sm:mb-12
        lg:mb-16

        mx-auto
        w-full
        max-w-6xl

        px-5
        sm:px-8

        py-6
        sm:py-8

        rounded-3xl
        
        
        border-gray-600

        lg:relative
        lg:left-40
      "
    >
      {/* Top Section */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-6
        "
      >
        <div>
          <p className="text-gray-500 uppercase tracking-wider text-sm sm:text-base">
            Current Weather
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            {weather.city}
          </h2>

          <p className="text-gray-600 mt-2 capitalize text-base sm:text-lg">
            {weather.description}
          </p>
        </div>

        <div className="flex justify-center sm:block">
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt="weather"
            className="w-24 h-24 sm:w-auto sm:h-auto"
          />
        </div>
      </div>

      {/* Weather Stats */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-3
          gap-5
          sm:gap-6
          mt-8
        "
      >
        <div className="bg-gray-100 rounded-2xl p-5 text-center">
          <p className="text-gray-500">Temperature</p>

          <h3 className="text-2xl sm:text-3xl font-bold mt-2">
            {weather.temperature}°C
          </h3>
        </div>

        <div className="bg-gray-100 rounded-2xl p-5 text-center">
          <p className="text-gray-500">Humidity</p>

          <h3 className="text-2xl sm:text-3xl font-bold mt-2">
            {weather.humidity}%
          </h3>
        </div>

        <div className="bg-gray-100 rounded-2xl p-5 text-center">
          <p className="text-gray-500">Wind</p>

          <h3 className="text-2xl sm:text-3xl font-bold mt-2">
            {weather.wind} m/s
          </h3>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
