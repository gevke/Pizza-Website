// Controller for Review routes, using repository interface
const { getRepository } = require('../repositories/review/reviewRepository');

module.exports = {
  async getAllReviews(req, res) {
    try {
      const repo = getRepository();
      const reviews = await repo.getAllReviews();
      res.json(reviews);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async getReview(req, res) {
    try {
      const repo = getRepository();
      const review = await repo.getReview(req.params.id);
      if (!review) return res.status(404).json({ error: 'Review not found' });
      res.json(review);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async createReview(req, res) {
    try {
      const repo = getRepository();
      const review = await repo.createReview(req.body);
      res.status(201).json(review);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async editReview(req, res) {
    try {
      const repo = getRepository();
      const review = await repo.editReview(req.params.id, req.body);
      if (!review) return res.status(404).json({ error: 'Review not found' });
      res.json(review);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async deleteReview(req, res) {
    try {
      const repo = getRepository();
      const success = await repo.deleteReview(req.params.id);
      if (!success) return res.status(404).json({ error: 'Review not found' });
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
