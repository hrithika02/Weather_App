import React, { useState } from "react";
import axios from "axios";
import search from "../assets/search.png";
import sun from "../assets/sun.png";
import moon from "../assets/moon.png";
import sunnycloud from "../assets/sunny cloud.png";
import rainycloud from "../assets/rainy cloud.png";

const Weather = () => {
  const [city, setcity] = useState("");
  const [temp, settemp] = useState("");
  const [weather, setweather] = useState("");
  const [humidity, sethumidity] = useState("");
  const [wind, setwind] = useState("");
  const [icon, seticon] = useState("");
  const [desc, setdesc] = useState("");
  const [forecast, setForecast] = useState([]);

  function getCustomIcon(condition) {
    switch (condition.toLowerCase()) {
      case "clear":
        return sun;
      case "clouds":
        return sunnycloud;
      case "rain":
        return rainycloud;
      case "drizzle":
        return rainycloud;
      case "thunderstorm":
        return rainycloud;
      case "snow":
        return moon;
      default:
        return sunnycloud;
    }
  }

  function handleChange(event) {
    setcity(event.target.value);

  }

  function getWeeklyForecast(cityName) {
    axios(
      `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=604bc19e0ee1804e0e751bebd7b3b95c`
    )
      .then((result) => {
        const dailyData = result.data.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );
        setForecast(dailyData.slice(0, 5));
      })
      .catch((err) => console.log(err));
  }

  function getweather() {
    if (!city) return;

    axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=604bc19e0ee1804e0e751bebd7b3b95c`
    )
      .then((result) => {
        settemp((result.data.main.temp - 273.15).toFixed(1));
        const mainWeather = result.data.weather[0].main;
        setweather(mainWeather);
        sethumidity(result.data.main.humidity);
        setwind(result.data.wind.speed);
        setdesc(result.data.weather[0].description);

        seticon(getCustomIcon(mainWeather));

        getWeeklyForecast(city);

        setcity("");
      })
      .catch((err) => console.log(err));
  }

  return (
    <>
      {/* Header */}
      <header className="header items-center flex flex-col pt-10 gap-6">
        <h1 className="text-white text-4xl md:text-6xl font-bold text-center p-6">
          Weather Report 🌦️
        </h1>
        <div className="text-white flex gap-4 w-full justify-center">
          <input
            type="text"
            value={city}
            placeholder="Search city..."
            onChange={handleChange}
            className="p-2 rounded-md w-2/4 bg-white/30 text-white"
          />
          <button
            onClick={getweather}
            className="text-white px-4 rounded-full transition"
          >
            <img src={search} alt="search" className="w-12 h-12" />
          </button>
        </div>
      </header>

      {/* Current Data */}
      {temp && (
        <div className="main-section text-white w-full mt-16 flex flex-col gap-4 items-center pr-2">
          <div className="flex gap-4 flex-col md:flex-row md:gap-10 items-center">
            <div>
              {icon && (
                <img
                  src={icon}
                  alt="weather icon"
                  className="w-60 h-60"
                />
              )}
            </div>
            <div className="date-time text-left flex flex-col gap-2">
              <h1 className="text-6xl font-semibold glow-text tracking-wider">{temp}°C</h1>
              <p className="text-2xl font-semibold capitalize text-blue-200 drop-shadow-md">
                {weather}
              </p>
              <p className="text-lg italic text-gray-200 capitalize opacity-90">
                {desc}
              </p>

              <p className="text-md font-medium text-cyan-300">
                💧 Humidity: <span className="font-bold">{humidity}%</span>
              </p>
              <p className="text-md font-medium text-green-300">
                🌬 Wind: <span className="font-bold">{wind} m/s</span>
              </p>

            </div>
          </div>
        </div>
      )}

      {/* Weekly Forecast */}
      {forecast.length > 0 && (
        <div className="w-full bg-transparent p-6">
          <p className="text-white text-4xl pl-10 font-semibold mb-4">
            Weekly Forecast
          </p>
          <div className="week-data text-white w-full flex gap-6 justify-around flex-wrap p-6 ">
            {forecast.map((day, index) => {
              const condition = day.weather[0].main;
              const dayIcon = getCustomIcon(condition);
              return (
                <div
                  key={index}
                  className="flex gap-4 flex-col bg-white/10 p-6 text-center 
             rounded-xl shadow-md text-2xl 
             hover:shadow-cyan-400/20 hover:scale-105 
             transition-transform transition-shadow duration-300 ease-in-out"
                >
                  <p className="text-4xl font-semibold text-cyan-300">
                    {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </p>

                  <img
                    src={dayIcon}
                    alt={day.weather[0].description}
                    className="w-48 h-40 mx-auto drop-shadow-md"
                  />

                  <p className="text-3xl font-bold text-yellow-300 glow-text">
                    {day.main.temp}°C
                  </p>

                  <p className="text-sm capitalize text-gray-300">
                    {day.weather[0].description}
                  </p>
                </div>

              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default Weather;