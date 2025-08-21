import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, BookOpen } from 'lucide-react';
import { booksData } from '../data/booksData';

export function CountryBooks() {
  const { countryName } = useParams<{ countryName: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 6;

  if (!countryName || !booksData[countryName]) {
    return (
      <div className="section-container text-center">
        <p className="text-lg text-accent-light">Country not found.</p>
        <Link to="/map" className="inline-flex items-center text-gold-dark hover:text-gold mt-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to World Map
        </Link>
      </div>
    );
  }

  const books = booksData[countryName];
  const totalPages = Math.ceil(books.length / booksPerPage);
  const startIndex = (currentPage - 1) * booksPerPage;
  const currentBooks = books.slice(startIndex, startIndex + booksPerPage);

  return (
    <>
      <header className="main-header">{countryName}</header>
      <div className="tagline">Ranked literary works from {countryName}</div>
      
      <div className="section-container">
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/map" 
            className="inline-flex items-center text-gold-dark hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to World Map
          </Link>
          <span className="text-accent-light">
            {books.length} books total
          </span>
        </div>

        <div className="books-grid">
          {currentBooks.map((book, index) => (
            <Link
              key={book.id}
              to={`/book/${book.id}`}
              className="book-card"
            >
              <div className="book-rank">#{startIndex + index + 1}</div>
              <div className="book-cover">
                <img 
                  src={book.coverUrl} 
                  alt={`${book.title} cover`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <div className="book-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < book.rating ? 'text-gold fill-current' : 'text-gold-border'}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-accent-light">({book.rating}/5)</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`pagination-button ${currentPage === i + 1 ? 'active' : ''}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}