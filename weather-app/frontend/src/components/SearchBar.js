import React, { useState } from 'react';

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group mb-2">
        <input
          type="text"
          className="form-control search-input"
          placeholder="Enter city name (e.g. Mumbai, Paris...)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-warning search-btn fw-semibold"
          disabled={loading || !city.trim()}
        >
          {loading ? '...' : '🔍 Search'}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
