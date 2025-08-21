import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import { booksData } from '../data/booksData';

export function WorldMap() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const countries = Object.keys(booksData).filter(country =>
    country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCountrySelect = (country: string) => {
    setSelectedCountry(country);
    setTimeout(() => {
      navigate(`/country/${country}`);
    }, 300);
  };

  return (
    <>
      <header className="main-header">World Literary Map</header>
      <div className="tagline">Select a country to explore its ranked literary treasures.</div>
      
      <div className="section-container">
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search className="w-5 h-5 text-accent-light" />
            <input
              type="text"
              placeholder="Search countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="map-container">
          <h3 className="text-center text-xl font-semibold text-gold-dark mb-8 font-serif">
            Available Countries
          </h3>
          
          <div className="countries-grid">
            {countries.map((country) => (
              <button
                key={country}
                onClick={() => handleCountrySelect(country)}
                className={`country-button ${selectedCountry === country ? 'selected' : ''}`}
              >
                <MapPin className="w-5 h-5 mr-2" />
                <span>{country}</span>
                <span className="book-count">
                  {booksData[country]?.length || 0} books
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}