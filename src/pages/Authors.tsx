import React from 'react';
import { authorsData } from '../data/authorsData';

export function Authors() {
  return (
    <>
      <header className="main-header">Authors</header>
      <div className="tagline">Browse new and popular authors from around the world.</div>
      
      <div className="section-container">
        <h2>Discover New & Popular Authors</h2>
        <div className="authors-grid">
          {authorsData.map((author) => (
            <div key={author.id} className="author-card">
              <h3>
                {author.name}
                <span className={`badge badge-${author.category.toLowerCase()}`}>
                  {author.category}
                </span>
              </h3>
              <ul>
                {author.books.map((book, index) => (
                  <li key={index}>{book}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}