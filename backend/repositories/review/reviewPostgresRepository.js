// Postgres repository for Review using Sequelize
const { Sequelize } = require('sequelize');
const defineReview = require('../../models/review/ReviewPostgres');

// Singleton sequelize instance, will be initialized in init
let sequelize = null;
let Review = null;

async function init() {
  if (!sequelize) {
    sequelize = new Sequelize(
      process.env.POSTGRES_DB,
      process.env.POSTGRES_USER,
      process.env.POSTGRES_PASSWORD,
      {
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        dialect: 'postgres',
        logging: false,
      }
    );
    Review = defineReview(sequelize);
    await sequelize.authenticate();
    // Don't sync (auto-create table) in prod, but safe for dev
    await Review.sync();
    console.log('Review table sync complete!');
  }
}

module.exports = {
  init,
  async getAllReviews() {
    await init();
    return await Review.findAll();
  },
  async getReview(id) {
    await init();
    return await Review.findByPk(id);
  },
  async createReview(data) {
    await init();
    return await Review.create(data);
  },
  async editReview(id, data) {
    await init();
    const review = await Review.findByPk(id);
    if (!review) return null;
    return await review.update(data);
  },
  async deleteReview(id) {
    await init();
    const review = await Review.findByPk(id);
    if (!review) return false;
    await review.destroy();
    return true;
  }
};
