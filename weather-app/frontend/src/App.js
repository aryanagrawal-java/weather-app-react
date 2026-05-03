import React, { useState } from 'react';
import axios from 'axios';
import WeatherCard from './components/WeatherCard';
import ForecastSection from './components/ForecastSection';
import SearchBar from './components/SearchBar';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const fetchWeather = async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`/api/weather?city=${encodeURIComponent(city)}`),
        axios.get(`/api/forecast?city=${encodeURIComponent(city)}`),
      ]);
      setWeather(weatherRes.data);
      setForecast(forecastRes.data);
    } catch (err) {
      setWeather(null);
      setForecast([]);
      if (err.response && err.response.data) {
        setError(err.response.data.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="fw-bold display-5">🌤️ WeatherNow</h1>
            <p className="opacity-75">Get real-time weather for any city in the world</p>
          </div>

          {/* Search Bar */}
          <SearchBar onSearch={fetchWeather} loading={loading} />

          {/* Popular cities */}
          <div className="d-flex gap-2 flex-wrap justify-content-center mt-3 mb-4">
            {['Delhi', 'Mumbai', 'London', 'New York', 'Tokyo'].map((city) => (
              <button
                key={city}
                className="popular-city-btn"
                onClick={() => fetchWeather(city)}
              >
                {city}
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-danger text-center border-0" role="alert"
              style={{ background: 'rgba(220,53,69,0.3)', color: '#fff' }}>
              ⚠️ {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-light" role="status" />
              <p className="mt-3 opacity-75">Fetching weather data...</p>
            </div>
          )}

          {/* Weather Card */}
          {!loading && weather && <WeatherCard weather={weather} />}

          {/* Forecast */}
          {!loading && forecast.length > 0 && <ForecastSection forecast={forecast} />}

          {/* Default empty state */}
          {!loading && !searched && (
            <div className="text-center py-5 opacity-75">
              <div style={{ fontSize: '4rem' }}>🌍</div>
              <p>Search for a city to see the weather</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
