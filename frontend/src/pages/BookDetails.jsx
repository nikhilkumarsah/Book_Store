import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReviewForm from '../components/ReviewForm';
import { bookAPI, reviewAPI } from '../utils/api';
import { toast } from 'react-toastify';



const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  
  useEffect(() => {
    fetchBookDetails();
    fetchReviews();
  }, [id]);

  const fetchBookDetails = async () => {
    try {
      const response = await bookAPI.getBookById(id);
      setBook(response.data);
    } catch (error) {
      toast.error('Error fetching book details');
      console.error('Error fetching book:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    setReviewsLoading(true);
    try {
      const response = await reviewAPI.getBookReviews(id);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleReviewAdded = (newReview) => {
    setReviews([newReview, ...reviews]);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="text-center">
          <svg className="spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="loading-text">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="not-found-container">
        <div className="text-center">
          <h2 className="not-found-title">Book Not Found</h2>
          <p className="not-found-text">The book you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="home-link"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="book-details-page">
      <div className="container">
        {/* Back Button */}
        <div className="back-button-wrapper">
          <Link
            to="/"
            className="back-button"
          >
            <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Books
          </Link>
        </div>

        {/* Book Details */}
      
        <div className="card book-details-card">
          <div className="book-image-container">
            <div className="image-wrapper">
              <img
                src={book.image?.url || '/placeholder-book.jpg'}
                alt={book.title}
                className="book-image"
              />
            </div>
          </div>

          <div className="book-info-container">
            <div className="book-header-section">
              <h1 className="book-title">
                {book.title}
              </h1>
              <div className="book-author">
                <span>by</span>
                <span className="author-name">
                  {book.author?.name}
                </span>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">
                  {book.pages}
                </div>
                <div className="stat-label">Pages</div>
              </div>
              <div className="stat-item">
                <div className="stat-small-value">
                  {formatDate(book.createdAt)}
                </div>
                <div className="stat-label">Created</div>
              </div>
              <div className="stat-item">
                <div className="stat-small-value">
                  {formatDate(book.publishedAt)}
                </div>
                <div className="stat-label">Published</div>
              </div>
            </div>

            <div className="description-section">
              <h2 className="description-title">Description</h2>
              <p className="description-text">
                {book.description}
              </p>
            </div>

            <div className="action-buttons">
              <button className="read-button">
                <svg className="read-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Read Book
              </button>
              <button className="save-button">
                <svg className="save-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Save for Later
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="reviews-section">
          <div className="card reviews-section-container">
            <h2 className="reviews-title">
              Reviews ({reviews.length})
            </h2>

            {/* Add Review Form */}
            <ReviewForm bookId={id} onReviewAdded={handleReviewAdded} />
          </div>

          {/* Reviews List */}
          <div className="card reviews-list">
            {reviewsLoading ? (
              <div className="text-center py-8">
                <svg className="spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="loading-text">Loading reviews...</p>
              </div>
            ) : reviews.length === 0 ? (
              <div className="no-reviews-container">
                <svg className="no-reviews-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                <h3 className="no-reviews-title">No reviews yet</h3>
                <p className="no-reviews-text">Be the first to share your thoughts about this book!</p>
              </div>
            ) : (
              <div className="reviews-list-container">
                {reviews.map((review) => (
                  <div key={review._id} className="review-item">
                    <div className="review-content">
                      <div className="user-avatar">
                        <span className="avatar-text">
                          {review.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="review-info">
                        <div className="review-header">
                          <h4 className="reviewer-name">{review.name}</h4>
                          <span className="review-date">
                            {formatDate(review.createdAt)}
                          </span>
                        </div>
                        <p className="review-comment">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;