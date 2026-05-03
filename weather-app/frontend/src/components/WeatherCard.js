import React from 'react';

function WeatherCard({ weather }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <div className="weather-card p-4 mb-4">
      {/* City & Country */}
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h2 className="fw-bold mb-0">{weather.city}</h2>
          <p className="opacity-75 mb-0">{weather.country}</p>
        </div>
        <div className="text-end">
          <img src={iconUrl} alt={weather.description} className="weather-icon" />
          <p className="text-capitalize opacity-90 mb-0" style={{ fontSize: '0.9rem' }}>
            {weather.description}
          </p>
        </div>
      </div>

      {/* Temperature */}
      <div className="text-center mb-4">
        <div className="temperature-display">{weather.temperature}°C</div>
        <p className="opacity-75">Feels like {weather.feelsLike}°C</p>
        <p className="opacity-75">
          ↓ {weather.minTemp}°C &nbsp; ↑ {weather.maxTemp}°C
        </p>
      </div>

      {/* Stats */}
      <div className="row g-3">
        <div className="col-4">
          <div className="stat-box">
            <div className="stat-label">💧 Humidity</div>
            <div className="stat-value">{weather.humidity}%</div>
          </div>
        </div>
        <div className="col-4">
          <div className="stat-box">
            <div className="stat-label">💨 Wind</div>
            <div className="stat-value">{weather.windSpeed} m/s</div>
          </div>
        </div>
        <div className="col-4">
          <div className="stat-box">
            <div className="stat-label">👁️ Visibility</div>
            <div className="stat-value">{weather.visibility} km</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
