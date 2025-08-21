import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Globe } from 'lucide-react';
import { getAllBooks } from '../data/booksData';

export function BookDetail() {
  const { bookId } = useParams<{ bookId: string }>();
  const book = getAllBooks().find(b => b.id === bookId);

  if (!book) {
    return (
      <div className="section-container text-center">
        <p className="text-lg text-accent-light">Book not found.</p>
        <Link to="/" className="inline-flex items-center text-gold-dark hover:text-gold mt-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="section-container">
        <Link 
          to={`/country/${book.country}`} 
          className="inline-flex items-center text-gold-dark hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to {book.country}
        </Link>

        <div className="book-detail-container">
          <div className="book-detail-cover">
            <img 
              src={book.coverUrl} 
              alt={`${book.title} cover`}
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          
          <div className="book-detail-info">
            <h1 className="book-detail-title">{book.title}</h1>
            <p className="book-detail-author">by {book.author}</p>
            
            <div className="book-meta">
              <div className="meta-item">
                <Calendar className="w-4 h-4" />
                <span>{book.year}</span>
              </div>
              <div className="meta-item">
                <Globe className="w-4 h-4" />
                <span>{book.country}</span>
              </div>
              <div className="meta-item">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < book.rating ? 'text-gold fill-current' : 'text-gold-border'}`}
                    />
                  ))}
                  <span className="ml-2">({book.rating}/5)</span>
                </div>
              </div>
            </div>

            <div className="book-description">
              <h3>About this book</h3>
              <p>{book.description}</p>
            </div>

            <div className="book-genres">
              {book.genres.map((genre) => (
                <span key={genre} className="genre-tag">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}