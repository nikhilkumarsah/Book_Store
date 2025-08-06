const express = require('express');
const { body } = require('express-validator');
const { getBookReviews, createReview } = require('../controllers/reviewController');

const router = express.Router();

// Get reviews for a book
router.get('/:bookId', getBookReviews);

// Create a review
router.post('/:bookId', [
  body('name').notEmpty().withMessage('Name is required'),
  body('comment').notEmpty().withMessage('Comment is required'),
], createReview);

module.exports = router;