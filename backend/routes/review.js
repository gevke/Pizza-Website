const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// Get all reviews
router.get('/', reviewController.getAllReviews);

// Get a specific review
router.get('/:id', reviewController.getReview);

// Create a new review
router.post('/', reviewController.createReview);

// Edit a review
router.put('/:id', reviewController.editReview);

// Delete a review
router.delete('/:id', reviewController.deleteReview);

module.exports = router;