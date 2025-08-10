// MongoDB repository for Review using Mongoose
const Review = require('../../models/review/ReviewMongo');

module.exports = {
  async getAllReviews() {
    return await Review.find();
  },
  async getReview(id) {
    return await Review.findById(id);
  },
  async createReview(data) {
    return await Review.create(data);
  },
  async editReview(id, data) {
    return await Review.findByIdAndUpdate(id, data, { new: true });
  },
  async deleteReview(id) {
    const res = await Review.findByIdAndDelete(id);
    return !!res;
  }
};
