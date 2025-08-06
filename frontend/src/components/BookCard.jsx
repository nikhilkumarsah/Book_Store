import React from 'react';
import { Link } from 'react-router-dom';


const BookCard = ({ book }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="book-card">
      {/* Book Image */}
      <div className="book-image-container">
        <img
          src={book.image?.url || '/placeholder-book.jpg'}
          alt={book.title}
          className="book-image"
        />
        <div className="pages-tag">
          <span className="pages-text">{book.pages} pages</span>
        </div>
      </div>

      {/* Book Details */}
      <div className="book-details">
        <div className="title-container">
          <h3 className="book-title">
            <Link to={`/book/${book._id}`}>
              {book.title}
            </Link>
          </h3>
          <p className="author-text">
            by <span className="author-name">{book.author?.name}</span>
          </p>
        </div>

        <p className="description-text">
          {book.description}
        </p>

        <div className="metadata-container">
          <span>Created: {formatDate(book.createdAt)}</span>
          <span>Published: {formatDate(book.publishedAt)}</span>
        </div>

        {/* Action Buttons */}
        <div className="button-group">
          <Link
            to={`/book/${book._id}`}
            className="read-button"
          >
            Read Book
          </Link>
          <Link
            to={`/book/${book._id}#reviews`}
            className="reviews-button"
          >
            Reviews
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;