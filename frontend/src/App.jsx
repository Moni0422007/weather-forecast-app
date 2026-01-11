import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return setError("Please enter a city");
    try {
      setError("");
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}?city=${city}`
      );
      setWeather(res.data);
    } catch (err) {
      setWeather(null);
      setError("City not found or server error");
    }
  };

  return (
    <div className="app-container">
      <h2 className="app-title">🌦 Weather Forecast App</h2>


      <div className="search-box">
        <input
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h3>{weather.name}</h3>
          <p>🌡 Temperature: {weather.main.temp} °C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>☁ Condition: {weather.weather[0].description}</p>
          <img
            src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
        </div>
      )}
    </div>
  );
}

export default App;
