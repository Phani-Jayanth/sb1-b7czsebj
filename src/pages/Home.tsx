import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Globe } from 'lucide-react';
import { booksData } from '../data/booksData';

export function Home() {
  const featuredCountries = ['India', 'France', 'Brazil', 'Japan', 'United Kingdom', 'United States'];

  return (
    <>
      <header className="main-header">Tale Trail</header>
      <div className="tagline">Explore literary gems from every country.</div>
      
      <div className="section-container">
        <div className="section-header">
          <h2>Timeless Books by Country</h2>
          <Link to="/map" className="map-link">
            <Globe className="w-4 h-4 mr-2" />
            Explore World Map
          </Link>
        </div>
        
        <div className="preview-grid">
          {featuredCountries.map((country) => {
            const countryBooks = booksData[country] || [];
            return (
              <div key={country} className="country-books">
                <h3>{country}</h3>
                <ul>
                  {countryBooks.slice(0, 3).map((book, index) => (
                    <li key={book.id}>
                      <Link 
                        to={`/book/${book.id}`}
                        className="book-link"
                      >
                        <BookOpen className="w-4 h-4 mr-2 opacity-60" />
                        <strong>{index + 1}. {book.title}</strong> by {book.author}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link 
                  to={`/country/${country}`}
                  className="view-all-link"
                >
                  View all books from {country} →
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}