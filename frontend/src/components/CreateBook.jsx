import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { bookAPI } from '../utils/api';


const CreateBook = ({ onBookCreated, editingBook, onEditComplete }) => {
  const [formData, setFormData] = useState({
    title: editingBook?.title || '',
    description: editingBook?.description || '',
    pages: editingBook?.pages || ''
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(editingBook?.image?.url || null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size should be less than 5MB');
        return;
      }
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!editingBook && !image) {
      toast.error('Please select an image for the book');
      return;
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('pages', formData.pages);
      
      if (image) {
        formDataToSend.append('image', image);
      }

      let response;
      if (editingBook) {
        response = await bookAPI.updateBook(editingBook._id, formDataToSend);
        toast.success('Book updated successfully!');
        onEditComplete(response.data.book);
      } else {
        response = await bookAPI.createBook(formDataToSend);
        toast.success('Book created successfully! Check your email for confirmation.');
        onBookCreated(response.data.book);
      }

      // Reset form
      setFormData({ title: '', description: '', pages: '' });
      setImage(null);
      setImagePreview(null);
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error saving book');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', pages: '' });
    setImage(null);
    setImagePreview(null);
    if (onEditComplete) {
      onEditComplete();
    }
  };

  return (
    <div className="book-form-container">
      <h2 className="form-title">
        {editingBook ? 'Edit Book' : 'Create New Book'}
      </h2>
      
      <form onSubmit={handleSubmit} className="form-layout">
        {/* Title */}
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Book Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter book title"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="form-textarea"
            placeholder="Enter book description"
          />
        </div>

        {/* Pages */}
        <div className="form-group">
          <label htmlFor="pages" className="form-label">
            Number of Pages *
          </label>
          <input
            type="number"
            id="pages"
            name="pages"
            required
            min="1"
            value={formData.pages}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter number of pages"
          />
        </div>

        {/* Image Upload */}
        <div className="form-group">
          <label htmlFor="image" className="form-label">
            Book Cover Image {!editingBook && '*'}
          </label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImageChange}
            className="form-input"
          />
          <p className="form-help-text">
            Accepted formats: JPG, PNG, GIF. Maximum size: 5MB
          </p>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="form-group">
            <label className="form-label">
              Image Preview
            </label>
            <div className="image-preview-container">
              <img
                src={imagePreview}
                alt="Preview"
                className="image-preview"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="button-group">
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
                {editingBook ? 'Updating...' : 'Creating...'}
              </div>
            ) : (
              editingBook ? 'Update Book' : 'Create Book'
            )}
          </button>
          
          {editingBook && (
            <button
              type="button"
              onClick={resetForm}
              className="cancel-button"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CreateBook;