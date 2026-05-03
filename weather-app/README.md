# WeatherNow - React + Node.js Weather App

A weather application that shows real-time weather data and short-term forecast for any city using the OpenWeatherMap API.

## Features

- Search weather for any city worldwide
- Shows temperature, feels like, min/max temp
- Humidity, wind speed, visibility stats
- Next few hours forecast
- Quick-search buttons for popular cities
- Beautiful glassmorphism UI

## Tech Stack

- **Frontend**: React.js, Axios, Bootstrap 5, CSS3
- **Backend**: Node.js, Express.js, Axios
- **API**: OpenWeatherMap (Free tier)

## Project Structure

```
weather-app/
├── backend/
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── SearchBar.js
    │   │   ├── WeatherCard.js
    │   │   └── ForecastSection.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/weather?city=Delhi | Current weather for a city |
| GET | /api/forecast?city=Delhi | 5-reading forecast for a city |

## Setup & Run Locally

### Step 1: Get a Free API Key
1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your profile → API keys → Copy your key

### Step 2: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Open .env and replace "your_api_key_here" with your actual API key
npm run dev
```

### Step 3: Frontend Setup
```bash
cd frontend
npm install
npm start
```

The app runs at `http://localhost:3000`  
The API runs at `http://localhost:5001`
