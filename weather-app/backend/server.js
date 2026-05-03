const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// GET current weather by city name
app.get('/api/weather', async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ message: 'City name is required' });
  }

  try {
    const weatherRes = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric', // Celsius
      },
    });

    const data = weatherRes.data;

    // Send back only what we need (clean response)
    const weatherData = {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      mainWeather: data.weather[0].main,
      minTemp: Math.round(data.main.temp_min),
      maxTemp: Math.round(data.main.temp_max),
      visibility: data.visibility ? (data.visibility / 1000).toFixed(1) : 'N/A',
    };

    res.status(200).json(weatherData);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: 'City not found. Please check the city name.' });
    }
    res.status(500).json({ message: 'Error fetching weather data. Try again.' });
  }
});

// GET 5-day forecast
app.get('/api/forecast', async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ message: 'City name is required' });
  }

  try {
    const forecastRes = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        cnt: 5, // next 5 readings (every 3 hours)
      },
    });

    const forecasts = forecastRes.data.list.map((item) => ({
      time: item.dt_txt,
      temp: Math.round(item.main.temp),
      description: item.weather[0].description,
      icon: item.weather[0].icon,
    }));

    res.status(200).json(forecasts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching forecast data' });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Weather server running on port ${PORT}`));
