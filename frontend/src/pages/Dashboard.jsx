import React, { useState, useEffect } from 'react';
import CreateBook from '../components/CreateBook';
import { bookAPI } from '../utils/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';


const Dashboard = () => {
  const [userBooks, setUserBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBook, setEditingBook] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchUserBooks();
  }, []);

  const fetchUserBooks = async () => {
    try {
      const response = await bookAPI.getUserBooks();
      setUserBooks(response.data);
    } catch (error) {
      toast.error('Error fetching your books');
      console.error('Error fetching user books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookCreated = (newBook) => {
    setUserBooks([newBook, ...userBooks]);
    setShowCreateForm(false);
  };

  const handleBookUpdated = (updatedBook) => {
    setUserBooks(userBooks.map(book =>
      book._id === updatedBook._id ? updatedBook : book
    ));
    setEditingBook(null);
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookAPI.deleteBook(bookId);
        setUserBooks(userBooks.filter(book => book._id !== bookId));
        toast.success('Book deleted successfully');
      } catch (error) {
        toast.error('Error deleting book');
        console.error('Error deleting book:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="loading-content">
          <svg className="spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="spinner-path" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291..." />
          </svg>
          <p className="loading-text">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome back, {user?.name}!</h1>
          <p className="dashboard-subtitle">Manage your books and track your publishing journey.</p>
        </div>

        <div className="stats-grid">
          {/* Stat Cards (repeated block) */}
          <div className="stat-card">
            <div className="stat-icon blue">
              {/* SVG */}
            </div>
            <div className="stat-info">
              <h3 className="stat-value">{userBooks.length}</h3>
              <p className="stat-label">Published Books</p>
            </div>
          </div>
          {/* Repeat for other stat cards... */}
        </div>

        <div className="create-button-wrapper">
          <button
            onClick={() => {
              setShowCreateForm(!showCreateForm);
              setEditingBook(null);
            }}
            className="create-button"
          >
            <svg className="create-icon" /* svg props */ />
            {showCreateForm ? 'Cancel' : 'Create New Book'}
          </button>
        </div>

        {(showCreateForm || editingBook) && (
          <div className="form-wrapper">
            <CreateBook
              onBookCreated={handleBookCreated}
              editingBook={editingBook}
              onEditComplete={(updatedBook) => {
                if (updatedBook) {
                  handleBookUpdated(updatedBook);
                } else {
                  setEditingBook(null);
                }
              }}
            />
          </div>
        )}

        <div className="book-list-wrapper">
          <div className="book-list-header">
            <h2 className="book-list-title">Your Books</h2>
          </div>

          {userBooks.length === 0 ? (
            <div className="empty-books">
              {/* SVG */}
              <h3>No books yet</h3>
              <p>Start your publishing journey by creating your first book!</p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="primary-button"
              >
                Create Your First Book
              </button>
            </div>
          ) : (
            <div className="book-list">
              {userBooks.map(book => (
                <div key={book._id} className="book-item">
                  <div className="book-details-wrapper">
                    <div className="book-cover">
                      <img src={book.image?.url || '/placeholder-book.jpg'} alt={book.title} />
                    </div>
                    <div className="book-info">
                      <h3 className="book-title">{book.title}</h3>
                      <p className="book-description">{book.description}</p>
                      <div className="book-meta">
                        <span>{book.pages} pages</span>
                        <span>Created: {formatDate(book.createdAt)}</span>
                        <span>Published: {formatDate(book.publishedAt)}</span>
                      </div>
                    </div>
                    <div className="book-actions">
                      <button onClick={() => { setEditingBook(book); setShowCreateForm(false); }} className="edit-button">Edit</button>
                      <button onClick={() => handleDeleteBook(book._id)} className="delete-button">Delete</button>
                      <a href={`/book/${book._id}`} target="_blank" rel="noopener noreferrer" className="view-button">View</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
