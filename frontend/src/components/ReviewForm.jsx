import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { reviewAPI } from '../utils/api';


const ReviewForm = ({ bookId, onReviewAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    comment: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await reviewAPI.createReview(bookId, formData);
      toast.success('Review added successfully!');
      onReviewAdded(response.data.review);
      setFormData({ name: '', comment: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error adding review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="review-form-container">
      <h3 className="review-form-title">Add a Review</h3>
      
      <form onSubmit={handleSubmit} className="form-layout">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Your Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="comment" className="form-label">
            Your Review *
          </label>
          <textarea
            id="comment"
            name="comment"
            required
            rows={4}
            value={formData.comment}
            onChange={handleChange}
            className="form-textarea"
            placeholder="Share your thoughts about this book..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="submit-button"
        >
          {loading ? (
            <div className="loading-spinner">
              <svg className="spinner-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Adding Review...
            </div>
          ) : (
            'Add Review'
          )}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;