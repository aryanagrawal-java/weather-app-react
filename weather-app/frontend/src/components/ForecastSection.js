import React from 'react';

function ForecastSection({ forecast }) {
  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="weather-card p-4">
      <h5 className="fw-semibold mb-3">⏱️ Next Few Hours</h5>
      <div className="row g-2">
        {forecast.map((item, index) => (
          <div className="col" key={index}>
            <div className="forecast-card">
              <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>{formatDay(item.time)}</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{formatTime(item.time)}</div>
              <img
                src={`https://openweathermap.org/img/wn/${item.icon}.png`}
                alt={item.description}
                style={{ width: '40px', height: '40px' }}
              />
              <div className="fw-bold">{item.temp}°C</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.8, textTransform: 'capitalize' }}>
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ForecastSection;
