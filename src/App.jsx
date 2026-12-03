import { useState, useEffect } from 'react';
import axios from 'axios';
import CitySearchForm from './components/CitySearchForm';
import CurrentWeatherPanel from './components/CurrentWeatherPanel';
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState('Toronto');
  const [weatherData, setWeatherData] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState('');

  useEffect(() => {
    const loadCityWeather = async () => {
      setIsFetching(true);
      setFetchError('');

      try {
        const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
        const endpoint = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          selectedCity
        )}&appid=${apiKey}&units=metric`;

        const response = await axios.get(endpoint);
        setWeatherData(response.data);
      } catch (err) {
        setFetchError(
          'Unable to load weather for that city. Check the city name or verify your API key.'
        );
        setWeatherData(null);
      } finally {
        setIsFetching(false);
      }
    };

    loadCityWeather();
  }, [selectedCity]);

  return (
    <main className="weather-app-shell">
      <header className="weather-header">
        <h1 className="app-heading">
          Weather <span>Forecast</span>
        </h1>
        <p className="student-tag">COMP 3123 — Lab Test 2 (101571126)</p>
      </header>

      <CitySearchForm onCitySubmit={setSelectedCity} />

      {isFetching && <p className="status-banner">Loading weather data...</p>}
      {fetchError && <p className="status-banner error-banner">{fetchError}</p>}
      {weatherData && !isFetching && (
        <CurrentWeatherPanel weatherData={weatherData} />
      )}
    </main>
  );
}

export default App;