const Review = require('../models/Review');
const Book = require('../models/Book');

const getBookReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Error fetching reviews' });
  }
};

const createReview = async (req, res) => {
  try {
    
    const { name, comment } = req.body;
    const { bookId } = req.params;

    const book = await Book.findById(bookId);
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Create review
    const review = new Review({
      book: bookId,
      name,
      comment,
    });

    await review.save();

    res.status(201).json({
      message: 'Review added successfully',
      review,
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ message: 'Error creating review' });
  }
};

module.exports = {
  getBookReviews,
  createReview,
};