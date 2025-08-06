import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';
import { bookAPI } from '../utils/api';
import { toast } from 'react-toastify';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await bookAPI.getAllBooks();
      setBooks(response.data);
    } catch (error) {
      toast.error('Error fetching books');
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="home-loading-wrapper">
        <div className="home-loading-inner">
          <svg className="spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="spinner-path" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="home-loading-text">Loading books...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-wrapper">
      <div className="home-hero">
        <div className="home-hero-inner">
          <div className="text-center">
            <h1 className="home-title">
              Welcome to <span className="highlight">BookStore</span>
            </h1>
            <p className="home-subtitle">
              Discover amazing books and share your literary creations with the world
            </p>
            <div className="home-search-box">
              <div className="search-input-wrapper">
                <input
                  type="text"
                  placeholder="Search books, authors, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="home-books-section">
        <div className="home-books-header">
          <h2 className="home-books-title">
            {searchTerm ? `Search Results (${filteredBooks.length})` : 'Featured Books'}
          </h2>
          <div className="home-books-count">
            {books.length} {books.length === 1 ? 'book' : 'books'} available
          </div>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="home-empty-state">
            <div className="home-empty-icon">
              <svg className="empty-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="home-empty-title">
              {searchTerm ? 'No books found' : 'No books available'}
            </h3>
            <p className="home-empty-description">
              {searchTerm 
                ? 'Try adjusting your search terms or browse all books.' 
                : 'Be the first to publish a book! Register and start sharing your stories.'
              }
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="home-reset-button"
              >
                View All Books
              </button>
            )}
          </div>
        ) : (
          <div className="home-books-grid">
            {filteredBooks.map((book) => (
              <div key={book._id} className="fade-in">
                <BookCard book={book} />
              </div>
            ))}
          </div>
        )}
      </div>

      {!searchTerm && (
        <div className="home-cta">
          <div className="home-cta-inner">
            <h2 className="home-cta-title">
              Ready to Share Your Story?
            </h2>
            <p className="home-cta-description">
              Join our community of authors and readers. Publish your books and connect with book lovers worldwide.
            </p>
            <div className="home-cta-buttons">
              <a href="/register" className="btn-primary">
                Get Started
              </a>
              <a href="/login" className="btn-outline">
                Sign In
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
