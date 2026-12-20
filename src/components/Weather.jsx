import axios from "axios";
import { useState } from "react";
import "./Weather.css";

function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    async function handleSearch() {
        if (!city.trim()) {
            setError("Please enter a city name.");
            setWeather(null);
            return;
        }

        try {
            setError("");

            const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

            const response = await axios.get(
                `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
            );

            setWeather(response.data);
        } catch (error) {
            setWeather(null);
            setError("City not found. Please enter a valid city name.");
        }
    }
    return (
        <div className="weather-container">
            <h1>Weather Report Application</h1>
            <p>Search for your city to know the weather.</p>

            <div className="search-box">
                {/* Keep your existing input and button here */}
                <input
                    type="text"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                />

                <button onClick={handleSearch}>Search</button>
            </div>

            {error && <p className="error-message">{error}</p>}
            {weather && (
                <div className="weather-details">
                    <h2>{weather.location.name}, {weather.location.country}</h2>

                    <h1>{weather.current.temp_c}°C</h1>

                    <p>Condition: {weather.current.condition.text}</p>

                    <p>Humidity: {weather.current.humidity}%</p>

                    <p>Wind Speed: {weather.current.wind_kph} km/h</p>

                    <img
                        src={`https:${weather.current.condition.icon}`}
                        alt="Weather condition"
                    />
                </div>
            )}
        </div>
    );
}

export default Weather;