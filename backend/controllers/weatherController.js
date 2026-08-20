const axios = require("axios");

const getWeather = async (req, res) => {
  try {
    const { city } = req.params;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: process.env.OPENWEATHER_API_KEY,
          units: "metric",
        },
      }
    );

    const data = response.data;

    res.json({
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      icon: data.weather[0].icon,
    });
  } catch (error) {
  console.log("Weather API Error:");
  console.log(error.response?.data || error.message);

  res.status(500).json({
    message: "Unable to fetch weather.",
  });
}
};

module.exports = { getWeather };