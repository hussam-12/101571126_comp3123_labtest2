import { useState } from 'react';

function CitySearchForm({ onCitySubmit }) {
  const [cityQuery, setCityQuery] = useState('');

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const cleanedCity = cityQuery.trim();
    if (cleanedCity) {
      onCitySubmit(cleanedCity);
      setCityQuery('');
    }
  };

  return (
    <form className="city-search-form" onSubmit={handleFormSubmit}>
      <input
        type="text"
        className="city-input"
        placeholder="Enter city name (e.g., Toronto, Hamilton, Tokyo)..."
        value={cityQuery}
        onChange={(event) => setCityQuery(event.target.value)}
      />
      <button type="submit" className="city-submit-btn">
        Get Weather
      </button>
    </form>
  );
}

export default CitySearchForm;