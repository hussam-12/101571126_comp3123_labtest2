function CurrentWeatherPanel({ weatherData }) {
  const { name, sys, main, weather, wind, visibility, clouds } = weatherData;
  const condition = weather[0];
  const weatherIconUrl = `https://openweathermap.org/img/wn/${condition.icon}@2x.png`;

  const formattedDate = new Date().toLocaleDateString('en-CA', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const [dayName, ...restOfDate] = formattedDate.split(',');

  return (
    <section className="weather-panel">
      <div className="weather-summary-pane">
        <h2 className="day-heading">{dayName}</h2>
        <p className="date-subheading">{restOfDate.join(',')}</p>
        <p className="location-label">
          {name}, {sys.country}
        </p>

        <img
          src={weatherIconUrl}
          alt={condition.description}
          className="condition-icon"
        />

        <h1 className="current-temp">{Math.round(main.temp)}°C</h1>
        <p className="condition-text">{condition.description}</p>
      </div>

      <div className="weather-metrics-pane">
        <div className="metric-item">
          <span>FEELS LIKE</span>
          <span>{Math.round(main.feels_like)}°C</span>
        </div>
        <div className="metric-item">
          <span>HUMIDITY</span>
          <span>{main.humidity}%</span>
        </div>
        <div className="metric-item">
          <span>WIND SPEED</span>
          <span>{wind.speed} m/s</span>
        </div>
        <div className="metric-item">
          <span>PRESSURE</span>
          <span>{main.pressure} hPa</span>
        </div>
        <div className="metric-item">
          <span>HIGH / LOW</span>
          <span>
            {Math.round(main.temp_max)}°C / {Math.round(main.temp_min)}°C
          </span>
        </div>
        <div className="metric-item">
          <span>CLOUDINESS</span>
          <span>{clouds.all}%</span>
        </div>
        <div className="metric-item">
          <span>VISIBILITY</span>
          <span>{(visibility / 1000).toFixed(1)} km</span>
        </div>
      </div>
    </section>
  );
}

export default CurrentWeatherPanel;